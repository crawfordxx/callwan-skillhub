import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compare } from '../scripts/compare.mjs'

const row = (id, value, at = '2026-12-12T12:00:00+08:00') => ({
  platform: '甲', cohort: '同期图文', id, at, metric: '收藏', value, source: '演练表/' + id,
})

test('累计领先与区间新增领先可以不同，重复记录不加总', () => {
  const start = '2026-12-12T10:00:00+08:00'
  const result = compare([row('a', 310), row('b', 80), row('b', 80), row('b', 20, start), row('a', 300, start)])
  assert.equal(result.length, 2)
  const [a,b] = result
  assert.equal(a.value, 310)
  assert.equal(a.median, 195)
  assert.equal(a.delta, 10)
  assert.equal(b.perHour, 30)
  assert.equal(b.previous.source, '演练表/b')
  assert.equal(b.hours, 2)
})

test('只比较同平台、同组、同指标、同观测时点，不用单次快照推断增长', () => {
  const rows = [row('a',0),row('b',2),{...row('a',12),platform:'乙'}, {...row('c',15),cohort:'历史'}, {...row('a',10),metric:'分享'},row('d',11,'2026-12-11T12:00:00Z')]
  const r = compare(rows)
  assert.deepEqual(r.map(x=>x.n),[2,2,1,1,1,1])
  assert.equal(r[0].relative,0)
  assert.equal(r[2].relative,null)
  assert.ok(r.every(x=>x.delta===null))
})

test('选最近两次，保留回撤，零基线不报倍数', () => {
  const r=compare([row('a',1,'2026-12-10T12:00:00Z'),row('a',5,'2026-12-11T12:00:00Z'),row('a',0),row('b',0),row('c',30)])
  assert.equal(r[0].delta,-5)
  assert.equal(r[2].relative,null)
  assert.equal(r[2].median,0)
})

test('缺值、冲突、时间无时区和不可靠标识需显式纠正', () => {
  for(const bad of [{value:null},{value:'1万+'},{value:-1},{id:1},{source:''},{at:'昨天'},{at:'2026-12-01T09:00:00'}])
    assert.throws(()=>compare([{...row('a',100),...bad}]))
  assert.throws(()=>compare([row('a',1),row('a',2,'2026-12-12T04:00:00Z')]),/冲突/)
  assert.throws(()=>compare([]))
})
