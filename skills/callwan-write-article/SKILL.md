---
name: callwan-write-article
version: 0.2.0
description: 从主题、采访、资料或已有草稿撰写公众号与深度长文。可只做选题比较、提纲、局部重写或配图建议。
triggers: [写文章, 写公众号, 长文, 深度文章, write article, 公众号文章, 写一篇关于]
group: text
requires: []
optional: [gen]
---

# 长文与公众号写作

沿用用户指定的题目、篇幅、素材、语气和交付形式。写完稿件就能满足用户时直接交稿。仅请求编辑一段文字时保留其他段落。配图是可选任务，文字工作无需配置生成服务。

## 按需选用

- **没有题目**。参考[选题角度](shared/topic-selection.md)。从现有读者问题、旧文和作者愿意公开的资料提出可区分的方向。要找实时爆文时，先用可用的数据来源核对。历史记录存在时查看已覆盖的角度和新增证据，不按固定天数去重。
- **已有题目**。根据读者问题、证据和反例安排结构。实测写清条件和观察，访谈保留对方语境，故事可按时间展开，评论区分事实和观点。需要结构启发时再读[写作框架](shared/frameworks.md)，把其中的篇幅、比例和情绪曲线当可选示例。
- **公众号**。参考[读者入口与复盘](shared/platform-dna/wechat.md)。标题、摘要和开头兑现同一承诺。没有搜索数据时不杜撰热词；不保证推荐或排名。
- **成稿检查**。用真实数字、故事和动作说明判断。核对原始链接或材料位置，保留限制和不同意见。没有证据的第一人称经历、访谈、数字或引语删去或标待补。需要润色时参考[表达检查](shared/de-ai-protocol.md)，保留作者真实口吻和专业术语。避免为制造冲突或金句改写事实。

## 配图与交付

确认需要配图时沿用已知范围与风格。参考[视觉提示词](shared/visual-prompts.md)，优先用实物或真实数据解释关键事实。示意图标明用途。下面 S 代表本技能目录。

```bash
$S/toolkit/gen image --prompt "..." --ratio 16:9 --tier draft
# 用户确认后
$S/toolkit/gen image --prompt "..." --ratio 16:9 --tier final --out workspace/projects/<slug>/images/cover.png
```

用户需要文件时保存到 `workspace/projects/<slug>/final.md`，按[运行约定](shared/runtime-rules.md)附实际产物链接。引用和待补事实随稿附上。交互模式在约定节点等确认；未授权制作图片时只给文字或插图建议。
