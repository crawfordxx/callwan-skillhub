# 橘信冬橘礼盒｜15 秒改成 6 秒

[下载剪辑版](cutdown.mp4) · [对照原片](../marketing/citrus-post.mp4) · [剪辑单](edl.json) · [分镜计划](storyboard.json) · [实测报告](cutdown.report.md) · [技能](../../skills/callwan-editor/SKILL.md)

[![四镜中间帧，依次为冬橘、三城分寄、产品包装与报价入口](sheet.jpg)](cutdown.mp4)

**委托**　给已看过长版的团购买家一条提醒广告。六秒内看清商品、服务城市、起订量和下一步。沿用虚构品牌的原片字卡，不能把询价说成包邮或保证到货。

## 剪辑决定

先删悬念开场和完整填表说明。观众已见过礼盒，直接从切面开始。三封信封保留叠放完成的动作，最后两镜留给包装和询价。画面用硬切，避开原片转场的果瓣遮罩。

| 镜头 | 原片帧区间 | 成片秒区间 | 核验 |
|---|---|---|---|
| 01 | 90–120 | 0.0–1.0 | 果肉切面，保留每盒 3 kg |
| 02 | 180–213 | 1.0–2.1 | 上海、杭州、苏州三行都能读到 |
| 03 | 237–288 | 2.1–3.8 | 交代包装与企业 30 盒起订 |
| 04 | 384–450 | 3.8–6.0 | 末帧停在申请分寄报价 |

以 30 fps 计，含入点、不含出点。30 + 33 + 51 + 66 = 180 帧。画面来自同一文件，剪辑单中的 start 是该文件内的秒数。配乐单独取原片 9 至 15 秒，开头淡入 45 毫秒，保留最后一个音的余韵。原片没有对白，故不做转写。机器报告中的人声定位提醒不适用于本条，字卡已经印在原片上，须看画面核字。

## 在仓库根目录复查

先把样片复制到临时目录，避免体检脚本将同名报告写回案例目录。结果可与[原始指标](report.json)比较。

```bash
case_dir=showcase/callwan-editor
review_dir=$(mktemp -d)
cp "$case_dir/cutdown.mp4" "$review_dir/"
python3 skills/callwan-editor/scripts/check.py film "$review_dir/cutdown.mp4" \
  --edl "$case_dir/edl.json" --storyboard "$case_dir/storyboard.json" --no-asr
```

[返回全部案例](../../docs/gallery-index.md)
