<h1 align="center">CallWan SkillHub</h1>

<p align="center">
  面向营销团队和内容创作者的 AI 技能库<br/>
  <strong>32 个技能 · 14 个场景组</strong><br/>
  作者 <a href="https://github.com/crawfordxx">马健涵（MJH，@crawfordxx）</a>
</p>

<p align="center">
  <a href="#从任务开始">从任务开始</a> ·
  <a href="#技能总览">技能总览</a> ·
  <a href="#安装">安装</a> ·
  <a href="docs/gallery-index.md">全部 32 个案例</a> ·
  <a href="#营销案例">营销案例</a> ·
  <a href="#技能案例">创作案例</a> ·
  <a href="#使用许可">使用许可</a>
</p>

团队准备推一款新产品时，可以先用客户访谈和竞品页面确定卖点，再把同一份证据用于搜索内容、短视频、数字人直播和销售跟进。投放后，用真实的咨询与订单数据决定下一轮改什么。

**先看成品**　[按技能选案例](docs/gallery-index.md) · [15 份独立报告](#单技能案例) · [橘信冬季礼赠企划](#营销案例) · [短剧与剪辑](#技能案例)

> **商用限制**　仅万联易达控股集团有限公司及其就本项目书面授权的合作伙伴可在有效授权范围内商用。其他个人、企业和机构仅可非商业使用。详见 [LICENSE](LICENSE)。

## 从任务开始

| 你手里有什么 | 可以直接交给助手的任务 | 建议起点 |
|---|---|---|
| 同行作品链接、导出或两次快照 | 哪条累计高，哪条最近还在涨？缺少可比数据时只列候选，别推算销量。 | [爆款发现与对标](skills/callwan-viral-content-analysis/SKILL.md) |
| 访谈记录和几份报价单 | 哪类客户更值得先服务？列出支持证据，以及什么结果会推翻你的判断。 | [市场调研](skills/callwan-market-research/SKILL.md) |
| 一个竞品网址 | 从访客第一次看到它追到提交表单前，标出每一步能查到和查不到的证据。 | [竞品营销拆解](skills/callwan-competitor-analysis/SKILL.md) |
| 近四周账号数据 | 阅读涨了，咨询没涨。先找出哪一步掉了，再排下周的内容。 | [自媒体运营](skills/callwan-social-ops/SKILL.md) |
| 网站报表和 AI 回答截图 | 区分网页收录、品牌被提及和官网被引用，给出一个可复测的页面改稿。 | [SEO](skills/callwan-seo-audit/SKILL.md) · [GEO](skills/callwan-geo-audit/SKILL.md) |
| 商品表与活动规则 | 做一轮 AI 无人直播彩排，演练换品后问上一个商品、优惠过期和人工接管。 | [直播策划](skills/callwan-ai-live/SKILL.md) |
| 一条真人原片和字幕 | 保留强调和停顿。帮我选哪些句子露脸，哪些用实拍，哪些做数据动效。 | [口播精剪](skills/callwan-talking-head-editor/SKILL.md) · [动效配镜](skills/callwan-studio/SKILL.md) |

**使用范围**　营销技能可以直接分析你提供的材料。实时调研需要助手有相应的联网或数据访问能力。AI 直播技能提供可彩排的运营方案，实际推流、数字人生成、自动回复和发布需要另接执行工具。仓库中的技能数量与具体客户端的可用清单分开统计。

## 技能总览

[场景组目录](packs.json)按任务整理所有独立技能，便于选用和组合。组名使用 `callwan-pack-*`，安装时使用表中的 `callwan-*` 单技能名。每个技能只有一个主组，其他流程可按需引用。

### 营销与运营

| 任务 | 技能 | 拿到的结果 |
|---|---|---|
| 爆款发现与内容对标 | [`callwan-viral-content-analysis`](skills/callwan-viral-content-analysis/SKILL.md) | 根据实际数据区分累计热度、区间增长和业务结果，支持[本地复算](skills/callwan-viral-content-analysis/references/compare.md) |
| 市场调研与进入判断 | [`callwan-market-research`](skills/callwan-market-research/SKILL.md) | 根据买方、采购周期、产能估算细分市场，给出验证方案 |
| 客户访谈与需求分析 | [`callwan-customer-research`](skills/callwan-customer-research/SKILL.md) | 把访谈、工单和评论整理成购买动机、阻力和反例 |
| 竞品营销拆解 | [`callwan-competitor-analysis`](skills/callwan-competitor-analysis/SKILL.md) | 从官网或应用链接追踪渠道、价格、落地页和转化路径 |
| 品牌定位与证据简报 | [`callwan-brand-positioning`](skills/callwan-brand-positioning/SKILL.md) | 对照替代方案，列出卖点、证据及不能承诺的内容 |
| 广告素材与投放复盘 | [`callwan-ad-review`](skills/callwan-ad-review/SKILL.md) | 把广告开头、受众、消耗和有效咨询放在一起比较 |
| 营销效果与增长实验 | [`callwan-marketing-measurement`](skills/callwan-marketing-measurement/SKILL.md) | 复算渠道成本、广告回报和增量，明确下一轮对照条件 |
| 自媒体运营与内容复盘 | [`callwan-social-ops`](skills/callwan-social-ops/SKILL.md) | 定位账号瓶颈，排选题日历，复盘主页访问、关注与咨询 |
| AI 无人直播策划与演练 | [`callwan-ai-live`](skills/callwan-ai-live/SKILL.md) | 生成 SKU 事实卡、逐段台本、问答分支和人工接管预案 |
| SEO 诊断与搜索意图 | [`callwan-seo-audit`](skills/callwan-seo-audit/SKILL.md) | 区分抓取、索引、搜索意图与到站后的转化问题 |
| GEO 与 AI 搜索引用核验 | [`callwan-geo-audit`](skills/callwan-geo-audit/SKILL.md) | 用真实回答核验提及、推荐、来源和准确性，设计复测 |
| 落地页与表单转化诊断 | [`callwan-landing-page-cro`](skills/callwan-landing-page-cro/SKILL.md) | 定位落地页和表单流失，交付文案改稿、事件定义与对照 |
| 线索分级与销售交接 | [`callwan-lead-management`](skills/callwan-lead-management/SKILL.md) | 整理线索、区分适配度与购买意向，给销售一份交接单 |
| 留存、续费与复购 | [`callwan-retention`](skills/callwan-retention/SKILL.md) | 按观察窗口核算激活、复购和续费，设计分群干预 |
| 真人口播剪辑 | [`callwan-talking-head-editor`](skills/callwan-talking-head-editor/SKILL.md) | 先剪人声，再按新时间码安排真人、实拍和动效，交付剪辑单 |

[国内运营案例与反例](shared/domestic-content-cases.md) · [营销案例与验收题](docs/marketing-examples.md) · [证据与指标口径](shared/marketing-evidence.md) · [项目与文章选读](docs/marketing-sources.md)

### 创意与制作

**🎬 视频**

| 技能 | 一句话能力 | 状态 |
|---|---|---|
| [`callwan-replicate`](skills/callwan-replicate/SKILL.md) | 给一条爆款，换人/换商品/换场景/换画风，镜头切点照原片，硬切 0 帧验收 | 🌱 v0.1 |
| [`callwan-studio`](skills/callwan-studio/SKILL.md) | 用代码做爆款级动效视频、HTML 幻灯片、动效官网；给真人口播逐句配 B-roll 镜头（507 个模板 + 505 种镜头词典 + 16 套风格 × 4 画幅） | 🏆 成熟 |
| [`callwan-director`](skills/callwan-director/SKILL.md) | 17 片种编导分镜表 + 分镜图 + 单文件 HTML 交付 | 🏆 成熟 |
| [`callwan-short-drama`](skills/callwan-short-drama/SKILL.md) | 8 片种短剧 / 漫剧：全剧单元与付费点 → 剧本 → 分镜 → 出片 → 剪辑 → 三评委自评 | 🌱 v0.4 |
| [`callwan-editor`](skills/callwan-editor/SKILL.md) | 逐镜片段拼成片：入出点、三层混音、字幕字卡、成片体检报告 | 🌱 v0.1 |
| [`callwan-gen-video`](skills/callwan-gen-video/SKILL.md) | 导演式提示词 + 草稿试参数 + 确认出片的视频编排 | 🌱 v0.1 |
| [`callwan-video-script`](skills/callwan-video-script/SKILL.md) | 按真人语气、实拍素材和目标时长写开场、逐字稿或分镜 | 🌱 v0.2 |

**🎨 设计与图片**

| 技能 | 一句话能力 | 状态 |
|---|---|---|
| [`callwan-designer`](skills/callwan-designer/SKILL.md) | 海报/封面/KV/Logo 设计与评审，为生图模型写高质量提示词 | 🏆 成熟 |
| [`callwan-gen-image`](skills/callwan-gen-image/SKILL.md) | 五要素提示词 + 人物设计逻辑 + 两档生成的生图编排 | 🌱 v0.1 |
| [`callwan-gen-infographic`](skills/callwan-gen-infographic/SKILL.md) | 知识拆解 + 五大布局框架 + 提示词包的信息图生产线 | 🌱 v0.1 |
| [`callwan-gen-cover`](skills/callwan-gen-cover/SKILL.md) | 三创意方向 + 平台规格锁定的封面生产线 | 🌱 v0.1 |

**✍️ 写作**

| 技能 | 一句话能力 | 状态 |
|---|---|---|
| [`callwan-write-article`](skills/callwan-write-article/SKILL.md) | 从选题、采访或原始资料写长文，可局部润色或配图 | 🌱 v0.2 |
| [`callwan-write-xhs`](skills/callwan-write-xhs/SKILL.md) | 按原始素材选单图、图文轮播或正文草稿 | 🌱 v0.2 |
| [`callwan-de-ai`](skills/callwan-de-ai/SKILL.md) | 任意文本四级去 AI 味，附逐级对照报告 | 🌱 v0.1 |

**🧩 网页 · 3D · PPT**

| 技能 | 一句话能力 | 状态 |
|---|---|---|
| [`callwan-gen-ui`](skills/callwan-gen-ui/SKILL.md) | 指定技术栈 + 10 大设计参考源 + awwwards 级品质自检；内置 10 个带图完整站点模板和 116 套单文件落地页预设 | 🌱 v0.1 |
| [`callwan-opus3d`](skills/callwan-opus3d/SKILL.md) | three.js 纯代码搭建可嵌入网页的交互式 3D 场景 | 🏆 成熟 |
| [`callwan-ppt`](skills/callwan-ppt/SKILL.md) | 把任意文档套进你自己的 PPT 模板，出可编辑 pptx。没有模板时用内置 51 套 HTML 演示风格 | 🏆 成熟 |

## 安装

阅读[使用许可](#使用许可)后，可以把这句话发给 Claude Code 或 pi 等支持安装技能的助手。

```
帮我安装 https://github.com/crawfordxx/callwan-skillhub 里的全部技能到你的技能目录
```

只想试用竞品、搜索和直播时，在仓库根目录按需安装。目标助手的技能目录需要已存在。

```bash
./install.sh --skills callwan-competitor-analysis,callwan-seo-audit,callwan-geo-audit,callwan-ai-live
```

已安装旧版的用户，更新仓库后重新运行安装器即可添加新技能。也可以按 [安装说明](AGENT-INSTALL.md) 手动安装。生成类技能需要配置自己的模型服务。

**从旧版升级**　技能名统一改为 `callwan-*`。请先在原仓库目录运行 `./install.sh --uninstall` 移除该仓库创建的旧链接，更新后再运行 `./install.sh`。自定义脚本和配置请同步改用 `callwan_gen`、`CALLWAN_PROVIDERS`、`CALLWAN_FONT` 和 `CALLWAN_ASR_MODEL`。

---

## 单技能案例

从办公室咖啡机选址到徒步装备口播精剪，下面每张封面都来自对应的三页报告。点击封面看完整案例和试做任务，点 PDF 下载。品牌、访谈与经营数据均为虚构。

<table>
  <tr>
    <td width="33%" align="center"><a href="showcase/callwan-market-research/README.md"><img src="showcase/callwan-market-research/preview.png" width="100%" alt="首批咖啡机，先装在哪里？"/><br/>市场调研</a> · <a href="showcase/callwan-market-research/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-customer-research/README.md"><img src="showcase/callwan-customer-research/preview.png" width="100%" alt="读书会，为什么有人临时退席？"/><br/>客户访谈</a> · <a href="showcase/callwan-customer-research/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-competitor-analysis/README.md"><img src="showcase/callwan-competitor-analysis/preview.png" width="100%" alt="体验课，何时才看得到余位？"/><br/>竞品拆解</a> · <a href="showcase/callwan-competitor-analysis/case.pdf">PDF</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="showcase/callwan-viral-content-analysis/README.md"><img src="showcase/callwan-viral-content-analysis/preview.png" width="100%" alt="收藏榜第一，今天还在涨吗？"/><br/>爆款发现</a> · <a href="showcase/callwan-viral-content-analysis/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-brand-positioning/README.md"><img src="showcase/callwan-brand-positioning/preview.png" width="100%" alt="人到齐了，还能再练两首吗？"/><br/>品牌定位</a> · <a href="showcase/callwan-brand-positioning/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-ad-review/README.md"><img src="showcase/callwan-ad-review/preview.png" width="100%" alt="点击少了一半，值得停吗？"/><br/>广告复盘</a> · <a href="showcase/callwan-ad-review/case.pdf">PDF</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="showcase/callwan-marketing-measurement/README.md"><img src="showcase/callwan-marketing-measurement/preview.png" width="100%" alt="优惠带来的订单，值多少？"/><br/>增长衡量</a> · <a href="showcase/callwan-marketing-measurement/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-social-ops/README.md"><img src="showcase/callwan-social-ops/preview.png" width="100%" alt="播放翻倍，试听预约去哪了？"/><br/>自媒体运营</a> · <a href="showcase/callwan-social-ops/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-ai-live/README.md"><img src="showcase/callwan-ai-live/preview.png" width="100%" alt="换品十秒后，观众追问旧券"/><br/>直播策划</a> · <a href="showcase/callwan-ai-live/case.pdf">PDF</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="showcase/callwan-seo-audit/README.md"><img src="showcase/callwan-seo-audit/preview.png" width="100%" alt="能打开的服务页，为什么没曝光？"/><br/>SEO 诊断</a> · <a href="showcase/callwan-seo-audit/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-geo-audit/README.md"><img src="showcase/callwan-geo-audit/preview.png" width="100%" alt="回答提到店名，就算推荐吗？"/><br/>AI 引用核验</a> · <a href="showcase/callwan-geo-audit/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-landing-page-cro/README.md"><img src="showcase/callwan-landing-page-cro/preview.png" width="100%" alt="预约页里，有多少人卡在上传？"/><br/>落地页转化</a> · <a href="showcase/callwan-landing-page-cro/case.pdf">PDF</a></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="showcase/callwan-lead-management/README.md"><img src="showcase/callwan-lead-management/preview.png" width="100%" alt="询价最急的，需要先回吗？"/><br/>销售交接</a> · <a href="showcase/callwan-lead-management/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-retention/README.md"><img src="showcase/callwan-retention/preview.png" width="100%" alt="小袋茶卖得好，还会再买吗？"/><br/>复购留存</a> · <a href="showcase/callwan-retention/case.pdf">PDF</a></td>
    <td width="33%" align="center"><a href="showcase/callwan-talking-head-editor/README.md"><img src="showcase/callwan-talking-head-editor/preview.png" width="100%" alt="剪掉重录，别剪掉押金条件"/><br/>口播精剪</a> · <a href="showcase/callwan-talking-head-editor/case.pdf">PDF</a></td>
  </tr>
</table>

[查看全部 32 个技能的交付样例](docs/gallery-index.md) · [复算骑行图文快照](showcase/callwan-viral-content-analysis/observations.json) · [对照口播剪前与剪后字幕](showcase/callwan-talking-head-editor/README.md)

## 营销案例

### 橘信 · 把冬天寄给你

“名单还没齐，财务先要总价。”这句采购访谈改变了礼盒的卖法。先让行政按城市和盒数询价，确认运费和档期后，再收齐每个人的地址。

[**14 页方案**](showcase/marketing/plan.pdf) · [**15 秒有声短片**](showcase/marketing/citrus-post.mp4) · [**复算表**](showcase/marketing/review.xlsx) · [技能与页码](showcase/marketing/README.md)

[![橘信冬季企业礼赠营销方案，PDF 第 1 页](showcase/marketing/cover.jpg)](showcase/marketing/plan.pdf)

**短片与方案内页**　B 版每份表单贵 10 元，每条合格询价却省了 80 元。算复购时，100 家首购企业中只有 60 家满了 30 天。点击下图查看[成本对比](showcase/marketing/page-7.png)和[复购分组](showcase/marketing/page-12.png)。

<table>
  <tr>
    <td width="41%"><a href="showcase/marketing/citrus-post.mp4"><img src="showcase/marketing/preview.gif" width="100%" alt="橘信企业分寄短片的无声预览，点击打开有声版"/></a></td>
    <td width="59%"><a href="showcase/marketing/page-7.png"><img src="showcase/marketing/page-7.png" width="100%" alt="PDF 第 7 页，B 版每条合格询价 120 元，比 A 版低 40%"/></a><br/><a href="showcase/marketing/page-12.png"><img src="showcase/marketing/page-12.png" width="100%" alt="PDF 第 12 页，60 家企业已满 30 天，12 家复购，复购率 20%"/></a></td>
  </tr>
</table>

**三张轮播海报**　从礼盒外观、配送范围到询价清单。点击查看 1080 × 1440 原图。

<p>
  <a href="showcase/marketing/poster-1.jpg"><img src="showcase/marketing/poster-1.jpg" width="32%" alt="把冬天寄给你，橘信冬橘礼盒，企业分寄 30 盒起"/></a>
  <a href="showcase/marketing/poster-2.jpg"><img src="showcase/marketing/poster-2.jpg" width="32%" alt="每盒三公斤，可申请分寄至上海、杭州和苏州"/></a>
  <a href="showcase/marketing/poster-3.jpg"><img src="showcase/marketing/poster-3.jpg" width="32%" alt="询价准备各城盒数、期望发货日和工作联系方式"/></a>
</p>

品牌、访谈和经营数据均为虚构，产品图为 AI 生成，未实际投放。封面和两张内页直接导自最终 PDF。[拿同一份输入试做](showcase/marketing/brief.md) · [更多营销验收题](docs/marketing-examples.md)

## 技能案例

### callwan-short-drama · 失物招领处的船

末班车停开，值班员在黄伞下找到一把铜钥匙。她打开失物柜，一艘小船正响着汽笛。

[![雨夜车站原创短剧六格分镜](showcase/callwan-short-drama/frames.jpg)](showcase/callwan-short-drama/animatic.mp4)

[24 秒有声分镜 MP4](showcase/callwan-short-drama/animatic.mp4) · [分场剧本与导演自审](showcase/callwan-short-drama/README.md) · [逐镜提示词与时间规划](showcase/callwan-short-drama/storyboard.json)

### callwan-editor · 同一条广告，六秒能留下什么？

删去开场提问与完整填表说明，把最后 2.2 秒留给起订条件和询价入口。下图为成片四个镜头的中间帧。

[![果肉、三城信封、礼盒、报价入口](showcase/callwan-editor/sheet.jpg)](showcase/callwan-editor/cutdown.mp4)

[6 秒剪辑版](showcase/callwan-editor/cutdown.mp4) · [15 秒原版](showcase/marketing/citrus-post.mp4) · [帧级剪辑单与实测报告](showcase/callwan-editor/README.md)

### 营销复盘 · 为什么表单更便宜，销售却拿不到客户？

一组虚构的同周期数据中，素材甲花费 1,200 元带来 60 份表单，素材乙同样花费带来 40 份。按表单成本看，甲只要 20 元，乙要 30 元。销售核实后，甲有 6 条有效线索，乙有 10 条。每条有效线索实际花了 **200 元和 120 元**。

这时值得检查的是广告承诺是否筛选到了合适客户。下一轮保持人群和预算不变，只改开头的适用条件，再按同一规则判定有效线索。[查看完整演练](docs/marketing-examples.md)

### callwan-replicate · 视频复刻

**给一条爆款视频，换掉你想换的（人物、商品、场景、画风），其余全部照原片来**：镜头切换时机、机位、构图、运镜、动作节拍。

它先用本地 FFmpeg 把原片拆成逐镜合同（候选切点 → 逐帧确认真硬切 → 每镜写清看到了什么、要换成什么），等你确认后再生成，最后按原片帧率**整数帧回拼**，机器验收每个硬切 0 帧误差，并自动出左右分屏、逐秒看板和下面这种对比 GIF。

> 每组都是 **左：原片 ｜ 右：复刻**，原片节选 9–15 秒。复刻全部按本技能流程做出：整段替换后跑偏的个别镜头单独重做，再按镜校准回拼，没有手工修帧。

<table>
  <tr>
    <td width="33%"><img src="docs/readme-assets/replicate-douyin-skincare.gif" width="100%" alt="douyin-skincare"/></td>
    <td width="33%"><img src="docs/readme-assets/replicate-dance.gif" width="100%" alt="dance"/></td>
    <td width="33%"><img src="docs/readme-assets/replicate-street-food.gif" width="100%" alt="street-food"/></td>
  </tr>
  <tr>
    <td align="center"><sub>抖音真人带货 · 换人换场景，产品不换</sub></td>
    <td align="center"><sub>舞蹈 · 换舞者，动作逐拍</sub></td>
    <td align="center"><sub>美食探店 · 换菜品换后厨</sub></td>
  </tr>
</table>

<p><img src="docs/readme-assets/replicate-tvc-perfume.gif" width="100%" alt="tvc-perfume"/></p>
<p align="center"><sub>TVC · 换模特与光粒，8 个硬切全部 0 帧</sub></p>

<p><img src="docs/readme-assets/replicate-ai-manju.gif" width="100%" alt="ai-manju"/></p>
<p align="center"><sub>AI 漫剧 · 写实转日系二次元，走位表情照原片</sub></p>

<p><img src="docs/readme-assets/replicate-outfit-change.gif" width="100%" alt="outfit-change"/></p>
<p align="center"><sub>变装卡点 · 两套裙子换成马面裙与红礼服，变装落在原片同一帧</sub></p>

<p><img src="docs/readme-assets/replicate-city-promo.gif" width="100%" alt="city-promo"/></p>
<p align="center"><sub>文旅宣传 · 现代都市换成江南古城，运镜转场保留</sub></p>

<p><img src="docs/readme-assets/replicate-film-action.gif" width="100%" alt="film-action"/></p>
<p align="center"><sub>电影片段 · 火焰换电光、老巷换赛博朋克（镜头时机未完全对上，见报告）</sub></p>

<p><img src="docs/readme-assets/replicate-talking-review.gif" width="100%" alt="talking-review"/></p>
<p align="center"><sub>口播测评 · 换主播换商品（口型未对齐原音轨，见报告）</sub></p>

<sub>⚠️ 以上原片取自网络公开视频，仅为 skills 能力测试使用，不作商业用途；如有侵权请联系 ksgt950817@gmail.com 删除。逐镜分镜、验收报告与完整分屏视频见 <a href="showcase/callwan-replicate/">showcase/callwan-replicate</a>。</sub>

**它怎么做到的**

| 步骤 | 谁来做 | 产出 |
|---|---|---|
| 拆原片 | 脚本：场景切点 + 抽帧联系表 + 切点前后逐帧图 | 候选镜头表 |
| 定分镜 | 模型看图：合并闪光/特效造成的假切点，逐镜写观察与替换方案 | `storyboard.json`（等你确认） |
| 生成 | 原片当参考视频 + 新主体参考图，整段替换；不支持参考视频时逐镜「先出替换关键帧再出视频」 | 草稿 → 终版 |
| 回拼验收 | 脚本：按原片帧率整数帧回拼，帧数守恒，硬切 0 帧检查 | 无字底片、分屏、看板、GIF、验收报告 |

---

### callwan-studio · 代码驱动动效视频

每一帧都是时间 t 的纯函数，先看拼图再出片。规则提炼自 30 条高赞爆款视频的逐帧拆解，附 17 张经典动效风格卡（等轴、扁平、像素、HUD、综艺花字、纸片剪贴、毛绒几何等）、30 张故事片 / 发布片风格卡（各带完整提示词）和两套故事片引擎（纸片剪贴、毛绒剧组：分镜 → 预览 → 逐帧渲染）、独立评委评审（不带制作上下文，7 维打分，每项 ≥ 7.5 才交付）、确定性渲染引擎（HTML→MP4）、合成配乐、多宽度截图体检。

**口播 B-roll 镜头库**：把逐字稿 / SRT 逐句切成句型（介绍人 / 列举 / 对比 / 数字 / 图表 / 排名 / 步骤 / 概念 / 流程 / 时间线 / 结论 / 章节 / 产品界面 / 证据），每句从镜头库里配一个镜头，内容用 JSON 填，时长跟台词走（最多 1.6× 加速或停在结束帧），16 套视觉风格一条视频只用一套，4 种画幅底部字幕带永远留空。507 个参数化模板开箱即用——20 个 archetype（大数字、条形、折线、环图、表格、清单、卡片网格、对比、步骤、时间线、节点流、动态文字、章节卡、转场卡、引语、应用窗、手机、文档证据、发布片场景、照片拼贴）× 选项 × 中文示例数据，覆盖 505 种镜头词典里的每一种句型；要新构图，给 archetype 加一份 preset 10 分钟。

```bash
node <skill>/broll/scripts/create.mjs --plan script.srt --out plan.json      # 逐句配镜头 → plan.md
node <skill>/broll/scripts/create.mjs --shot kpi-quad-strip --out 01 --data 01.json --duration 6.3 --media presenter.mp4 --render
```

<p><img src="docs/readme-assets/broll-1.jpg" width="100%" alt="b-roll shots"/></p>
<p><sub>镜头库节选 · <a href="showcase/callwan-studio/docs/broll-reel.mp4">看 69 秒成片</a> · <a href="showcase/callwan-studio/broll/index.html">507 个镜头 × 16 套风格的全集页</a></sub></p>

<p>
  <img src="docs/readme-assets/studio-1.jpg" width="49%" alt="swiss reel"/>
  <img src="docs/readme-assets/studio-2.jpg" width="49%" alt="paper cloud"/>
</p>

### callwan-opus3d · 交互式 3D 场景

平面图 → 分区施工 → 截图对比 → 打包成可双击打开、可 iframe 嵌入的单文件 HTML。鼠标拖动旋转、滚轮缩放、右键平移。

<p><img src="docs/readme-assets/opus3d.jpg" width="70%" alt="3d scene"/></p>
<p><sub>乌镇水乡 · 完整动图见 <a href="showcase/callwan-opus3d/docs/preview.gif">preview.gif</a></sub></p>

### callwan-ppt · 模板套用生成可编辑 PPTX

自动拆解你的模板（版式/母版/色板/字体），按内容形态匹配版式，颜色字体全取自模板，背景 logo 原样保留——标准是"像模板本来就长这样"。

<p>
  <img src="docs/readme-assets/ppt-1.jpg" width="49%" alt="consulting deck"/>
  <img src="docs/readme-assets/ppt-2.jpg" width="49%" alt="tourism deck"/>
</p>

### callwan-director · 17 片种编导分镜

"我想做个视频" → 判定片种 → 按片种规矩写分镜表（镜号/时间码/景别运镜/画面/台词/音效/转场）→ 出图前过导演审核 → 每镜分镜图 → 单文件 HTML 交付。

<p><img src="docs/readme-assets/director-1.jpg" width="100%" alt="tvc"/></p>
<p><img src="docs/readme-assets/director-2.jpg" width="100%" alt="short drama"/></p>
<p><img src="docs/readme-assets/director-3.jpg" width="100%" alt="city tourism"/></p>

### callwan-designer · 视觉设计与评审

设计 = 编码，观看 = 解码。海报、封面、KV、Logo、活动物料，或给现有设计打分改进——三层关评判标准，任何主题适用。

<p>
  <img src="docs/readme-assets/designer-1.jpg" width="24%" alt="brand"/>
  <img src="docs/readme-assets/designer-2.jpg" width="24%" alt="festival"/>
  <img src="docs/readme-assets/designer-3.jpg" width="24%" alt="book cover"/>
  <img src="docs/readme-assets/designer-4.jpg" width="24%" alt="logo"/>
</p>

### callwan-write-article · 深度长文生产线

[《多卖了 30 份早餐，为什么还少赚 240 元？》](showcase/callwan-write-article/example-02.md)把发券实验写成一篇经营手记，读者可以回到原表复算。

有明确题目就直接写。需要选题时，依据读者问题、近期样本与作者能提供的材料比较方向，保留观点的证据和反例。

> 案例：[《为什么你收藏了 500 篇教程，还是什么都没学会》](showcase/callwan-write-article/example-01.md) ——痛点型框架，含选题评分与去 AI 味记录；作者亲历和数据留了 `[待补]` 占位，不替作者编。

### callwan-write-xhs · 小红书图文

[《公司寄年礼，地址没收齐也能问价吗？》](showcase/callwan-write-xhs/example-02.md)含三张轮播原图、可复制的询价清单和置顶回复。

可以只写正文，也可以围绕实拍或授权资料做图文。按阅读任务决定首图、页数和标签。

> 案例：[《普通人怎么开始跑步（无痛版）》](showcase/callwan-write-xhs/example-01.md) —— 9 图提炼式，含标题三选一、正文文案、标签与免责声明。

### callwan-de-ai · 去 AI 味改写器

[读书会通知改写](showcase/callwan-de-ai/example-02.md)将迟到、取消和退费拆成三句话，保留每场活动各自的退费条件。

> **改写前**："随着人工智能的飞速发展，内容创作行业正在经历深刻变革。值得注意的是……首先……其次……综上所述……"
> **改写后**："给几个工具同一个题目，出来的初稿是不是常常长一个样——开头宏大叙事，中间三条要点，结尾升华？效率确实高。高到让人想问一句：如果所有工具写的都长一个样，用工具的意义是什么？"
>
> 原文没有的经历和数字一律不编，缺具体性的地方标 `[此处建议补充]` 留给作者填。

四级协议：词汇清洗 → 结构打散 → 认知人味化 → 声音终检。[对照报告示例 →](showcase/callwan-de-ai/example-01.md)

### callwan-gen-image · 生图编排（内置人物设计逻辑）

五要素提示词 + **角色卡十要素**（骨相/五官/皮肤/神态各一句，至少两处不完美细节）——画面里需要人又没照片时，先设计人物再生成画面，角色可跨图复用。

<p><img src="docs/readme-assets/gen-character.jpg" width="45%" alt="character portrait"/></p>
<p><sub>角色卡生成：深夜独立开发者 · 32 岁（定妆照，跨画面可复用）</sub></p>

### callwan-gen-infographic · 知识信息图

知识拆解 4–6 模块 → 五大布局（阶梯/对比/因果/辐射/时间轴）→ 图上文案 → 结构化提示词包。生成失败时，提示词包本身就是交付物。

<p><img src="docs/readme-assets/gen-infographic.jpg" width="45%" alt="infographic"/></p>
<p><sub>"收藏≠学会" · 阶梯式布局，图上文字模型直出、逐字校对 · <a href="showcase/callwan-gen-infographic/">提示词</a></sub></p>

### callwan-gen-cover · 文章封面

三创意方向（直接冲击 / 氛围 / 信息可视化）各出一稿，平台规格锁定，主体必须落在缩略图安全区内，交付带标题的成品——短标题模型直出，位置要求严格时走底图 + 排版叠字。

<p>
  <img src="docs/readme-assets/cover-a.jpg" width="32%" alt="direct"/>
  <img src="docs/readme-assets/cover-b.jpg" width="32%" alt="atmos"/>
  <img src="docs/readme-assets/cover-c.jpg" width="32%" alt="infoviz"/>
</p>
<p><sub>同一篇文章的三个创意方向：A 直接冲击 · B 氛围 · C 信息可视化（A、C 为底图 + 排版叠字，<a href="showcase/callwan-gen-cover/">看源文件</a>）</sub></p>

### callwan-gen-video · 视频生成编排

导演式提示词（场景总述 + Timeline 时间轴）→ 低价档试参数 → 确认 → 正式档出片。逐镜质检，失败只重出该镜。

<p><img src="docs/readme-assets/gen-video-frame.jpg" width="60%" alt="video frame"/></p>
<p><sub>样片帧 · <a href="showcase/callwan-gen-video/sample-01.mp4">看完整 10 秒 mp4</a>（书堆上的橘猫 · seed-2-mini 档）</sub></p>

### callwan-video-script · 短视频脚本

[排练室的 25 秒口播](showcase/callwan-video-script/example-02.md)用两块磁贴演示何时能加半小时，台词、手部动作、屏幕文字逐段对应。

根据内容选择开场和节奏，演示留足操作时间，人物表达保留必要停顿。逐字稿和分镜可以排成一张提词卡：选中的钩子高亮，每段左边时间码、中间逐字稿（红色下划线 = 重读，「／」= 停半拍），右边这一段的画面、字幕和音效，拿着就能录。

<p><img src="docs/readme-assets/video-script.jpg" width="60%" alt="口播提词卡"/></p>

> 537 是占位数字，录制前换成你自己的。[完整脚本 + 分镜表 →](showcase/callwan-video-script/example-01.md)

### callwan-gen-ui · 网站 UI 设计

**指定技术栈保证 oneshot 品质**：shadcn/ui（Nova 风格）组件 · Lucide 图标 · Motion 动画 · react-resizable-panels 布局 · dnd-kit 拖拽 · Zustand 状态——同类能力只装一个库，全站一套设计语言。

写任何区块前先查对应参考源（导航→navbar.gallery，CTA→cta.gallery，布局→bentogrids.com，微交互→60fps.design……共 10 个），然后进入 **awwwards 级自检循环**：真实跑起来截图，先过硬指标（移动端无横滚 / 对比度 / Lighthouse），再按 Design 40% / Usability 30% / Creativity 20% / Content 10% 打分，任何一维不到 9 分就修了重评，最多三轮。

> 对你的 Agent 说："用 callwan-gen-ui 做一个深色高级感的 AI 产品落地页"——下面就是这句话跑出来的结果（虚构产品「墨隙」，三轮自检后 Lighthouse 移动端 Performance 98 / Accessibility 100）：

<p><img src="docs/readme-assets/gen-ui-1.jpg" width="100%" alt="墨隙落地页首屏"/></p>
<p><img src="docs/readme-assets/gen-ui-2.jpg" width="100%" alt="墨隙功能网格"/></p>

> [设计 tokens、三轮自检记录、移动端截图与源码 →](showcase/callwan-gen-ui/README.md)

---

## 创作知识总览

各技能背后的创作知识（171 条短剧样本、30 条代码动效样本的拆解规律，17 片种编导卡，505 种 B-roll 镜头词典，剪辑、复刻、产线、写作、设计、网站、封面方法论）汇成一个单文件网页：克隆后打开 [`docs/knowledge/index.html`](docs/knowledge/index.html)。改了任何 reference 后运行 `python3 tools/build_portal.py` 重新生成。

---

## 🧩 第三方动效库

[`shared/motion-stack/`](shared/motion-stack/README.md) 收进了 Motion、Anime.js、lottie-web、Konva、two.js、gifenc、shifty、TweenJS、ola 的浏览器构建（原样拷贝、随附 LICENSE），以及 Manim、Motion Canvas、Lume、affectUI、OpenUI 的接入方式；选型表、在 `seek(t)` 渲染器里的用法、GIF 导出都在里面。以下许可只适用于对应的第三方组件，详见 [LICENSES.md](shared/motion-stack/LICENSES.md)——13 个 MIT 可商用；affectUI 只收 Free 组件，Remotion 因公司许可不收录。

```html
<script src="shared/motion-stack/vendor/anime/anime.umd.min.js"></script>
```

---

## 🤝 贡献

欢迎提交新技能和改进！每个技能是一个独立目录（`SKILL.md` + 参考资料），本仓库提供结构自检工具。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 使用许可

[马健涵（MJH，@crawfordxx）](https://github.com/crawfordxx) 是 CallWan SkillHub 的唯一所有人，保留项目原创内容的著作权。作者授予万联易达的商用许可为**非独占、可撤回**的许可，项目所有权仍归作者。

| 使用场景 | 是否允许 |
| --- | --- |
| 个人学习、非营利教学、不服务于商业经营的研究 | 允许。分享时请保留署名和许可，注明修改 |
| 企业内部生产、广告推广、付费接单、商业交付或集成到收费服务 | 仅限万联易达控股集团有限公司及其就本项目书面授权的合作伙伴 |
| 仅有业务合作关系，未取得项目书面授权 | 不可商用 |

合作伙伴只能在书面授权的范围和期限内商用。作者可书面撤回全部或部分商用授权。万联易达授权终止或缩减时，合作伙伴基于该授权取得的权限同步终止或缩减。

完整条款以 [LICENSE](LICENSE) 为准。此前按 MIT 许可发布的版本仍适用原许可。第三方组件和素材各有使用条件，请查阅[第三方声明](THIRD_PARTY_NOTICES.md)和[动效库许可清单](shared/motion-stack/LICENSES.md)。
