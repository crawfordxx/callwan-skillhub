import { readFileSync, realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// 同一作品的相邻快照用于算增量，同一时点的不同作品用于算样本中位数。
export function compare(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('需要非空的观测数组')
  const series = new Map()
  for (const [i, row] of rows.entries()) {
    const { platform, cohort, metric, id, source, at, value } = row ?? {}
    const fields = [platform, cohort, metric, id, source, at]
    if (fields.some(x => typeof x !== 'string' || !x.trim() || x.trim() !== x)
        || !Number.isSafeInteger(value) || value < 0) {
      throw new Error(`第 ${i + 1} 条需要完整标识、来源、时间和精确的非负整数计数`)
    }
    const time = Date.parse(at)
    if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d{1,3})?)?(Z|[+-]\d\d:\d\d)$/.test(at)
        || !Number.isFinite(time) || new Date(at.slice(0,10)).toISOString().slice(0,10) !== at.slice(0,10)) {
      throw new Error(`第 ${i + 1} 条观测时间需为含时区的 ISO 日期时间`)
    }
    const key = JSON.stringify([platform, cohort, metric, id])
    if (!series.has(key)) series.set(key, new Map())
    const snapshots = series.get(key)
    if (snapshots.has(time) && snapshots.get(time).value !== value) {
      throw new Error(`第 ${i + 1} 条与同一时点的计数冲突，请先核对`)
    }
    snapshots.set(time, { platform, cohort, metric, id, source, at: new Date(time).toISOString(), value })
  }

  const groups = new Map()
  const latest = Array.from(series.values(), snapshots => {
    const [end, start] = [...snapshots.keys()].sort((a,b) => b-a)
    const current = snapshots.get(end)
    const previous = snapshots.get(start) ?? null
    const hours = previous ? (end - start) / 3600000 : null
    const delta = previous ? current.value - previous.value : null
    const key = JSON.stringify([current.platform, current.cohort, current.metric, current.at])
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(current.value)
    return { key, current, previous, hours, delta }
  })
  const baselines = new Map()
  for (const [key, values] of groups) {
    values.sort((a,b) => a-b)
    const n = values.length
    const mid = Math.floor(n / 2)
    const median = n % 2 ? values[mid] : (values[mid-1] + values[mid]) / 2
    baselines.set(key, { n, median })
  }
  return latest.map(({ key, current, previous, hours, delta }) => {
    const { n, median } = baselines.get(key)
    return { ...current, n, median, relative: n > 1 && median > 0 ? current.value / median : null,
      previous, hours, delta, perHour: previous ? delta / hours : null }
  })
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('用法：node compare.mjs observations.json')
  console.log(JSON.stringify(compare(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2))
}
