# 营销实务选读

选工具先看它能提供哪一种证据。以下链接是延伸阅读，SkillHub 不会自动安装这些项目或调用其服务。本文记录的是各自的适用范围，引用项目不代表获得其代码、数据或素材的商用许可。

## GitHub 项目

| 场景 | 可查阅的原始材料 | 值得借鉴的做法 | 在 SkillHub 里的取舍 |
|---|---|---|---|
| 竞品营销 | [DansUGC · REM](https://github.com/dansugc/reverse-engineer-marketing/tree/d7b2d97f6d5eeef0730709d3237969e94f0692c5) | 让报告里的判断能逐项回到渠道证据 | 用证据编号、未知项和时点验证。没有捆绑采集器，不能默认拿到广告库和社媒数据 |
| 客户访谈与转化 | [Marketing Skills · 访谈](https://github.com/coreyhaines31/marketingskills/blob/47035bbd89c1b472dc54c011189d234d68e9c234/skills/customer-research/SKILL.md) · [CRO](https://github.com/coreyhaines31/marketingskills/blob/47035bbd89c1b472dc54c011189d234d68e9c234/skills/cro/SKILL.md) | 从访谈、公开反馈、主动提问三条路径找需求，先确定页面目标 | 将需求材料与页面承诺成对检查，保留反例 |
| 销售反馈 | [AI Marketing Skills · 客群分析](https://github.com/ericosiu/ai-marketing-skills/blob/962484b6efbc06c558c60eca53525778ed4a61a7/sales-pipeline/icp_learning_analyzer.py) | 用后续商机结果校正理想客户画像 | 以匿名样本检查分级误差，不连接 CRM 或发送外联消息 |
| 搜索诊断 | [Claude SEO · 技术检查](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/skills/seo-technical/SKILL.md) | 将抓取与可索引性分开检查 | 按页面类型抽样，记录是否本来就应当收录 |
| AI 引用 | [GEO SEO · 引文可读性](https://github.com/zubair-trabzada/geo-seo-claude/blob/989cae01e8ebbc42a9ec798eb9e7cb423f5ec89c/skills/geo-citability/SKILL.md) | 单独抽出一段话，判断读者能否确认主体、事实与条件 | 把这项检查用作编辑建议，实际引用必须看回答证据 |
| 小红书运营 | [小红书运营技能目录](https://github.com/vivy-yi/xiaohongshu-skills/tree/b42ff691c78c07bc917881d8ad3460b83fc0acb1) | 区分发现、互动、主页访问和转化 | 只作分类参考，没有引入原技能文件 |
| 数字人直播 | [Streamer-Sales](https://github.com/PeterH0323/Streamer-Sales/tree/11acb44b62edb93a1902d356f9c8b6f10a535cc8) | 将商品检索、讲解、语音和数字人表现分开 | 技能交付事实卡、话术和演练方案，没有集成其运行代码或模型 |

## X 上的实战分享

[国内案例对照](../shared/domestic-content-cases.md)整理了公众号、抖音、小红书、视频号、B 站和本地生活的不同经营情境。每项都列出可观察的差异与可能推翻建议的证据。

下列案例适合用来设计测试。作者自报的流量、收入、转化或工具效果没有作为业务基准。

| 原帖 | 可以直接拿去验证的问题 |
|---|---|
| [Corey Haines · 企业增长时间线](https://x.com/coreyhainesco/status/2120509394224095603) | 把定价、上新、投放和内容放在同一时间轴，哪些增长解释经不起时间先后核对？ |
| [Shenyuan Wang · 搜索与答案优化清单](https://x.com/ShenyuanNext/status/2138666503796908041) | 页面可被抓取、答案能读懂、实际被引用，这三步各有什么证据？ |
| [王大锤 · 账号增长复盘](https://x.com/boniusex/status/2138221352100467131) | 流量进了主页之后，简介和置顶内容能否让目标客户理解关注的价值？ |
| [沈美丽子 · 直播讲解与互动](https://x.com/Shenmeili1213/status/2061456150223348157) | 把话术、演示和弹幕放回对应的直播时段，排除切品和优惠影响后还有哪些值得复测？ |
| [Dan Rosenthal · 销售机会筛选](https://x.com/dan__rosenthal/status/2074863623239798895) | 目标客户是否适配，是否有近期需求，团队能否在当前时间内承接？ |
| [数字生命卡兹克 · 短视频制作](https://x.com/khazix0918/status/2137783884465201645) | 听完粗剪后，哪些句子需要真人表情，哪些必须用实拍证明，哪些适合动效解释？ |

## 搜索技术核对

Google 的抓取和索引行为以它自己的文档为准。可分别查阅 [noindex 的使用条件](https://developers.google.com/search/docs/crawling-indexing/block-indexing)、[重复 URL 与规范化](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) 和 [AI 搜索功能指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)。这些说明不能外推为其他引擎的排名公式。
