# 失物招领处的船

[观看 24 秒有声分镜](animatic.mp4) · [六镜原图](frames.jpg) · [结构化分镜与逐镜提示词](storyboard.json) · [短剧技能](../../skills/callwan-short-drama/SKILL.md)

[![雨夜车站，黄伞下的钥匙打开旧柜，柜里的红帆船出现在铁轨上](frames.jpg)](animatic.mp4)

## 立项

**一句话故事**　末班车停开，值班员在失物柜里找到了末班船。

原创单集奇幻悬疑，面向横屏短片观众。以物件的反常尺度制造悬念。六张 AI 绘制的水彩分镜按 24 fps 编排，配叙事字卡、雨声和原创配乐。这是供导演审节奏的有声分镜，人物动作留给后续拍摄。

**人物**　叶汀，32 岁，站务员。齐颏黑发，细长眼，墨绿工装里面套一件奶油色毛衣。她说话像念失物登记，先报物件，后报时间。封站前，她得核清最后一件失物。昨日已经签收的伞又回到了架上。她决定亲自查那只十年没开过的铁柜。

**规则**　车站只有这一只旧柜。停运的雨夜，值班人取出模型，窗外才出现同款的全尺寸实物。灯是两者的识别标记。模型只有一只，叶汀不能同时叫来第二艘船。观众可以争论她会不会登船。

## 两场戏

**第一场 · 夜内，值班室，00–09 秒**　雨打站棚。玻璃后只有一盏灯。叶汀划掉末班车，抬眼看见一排黑伞里那一抹黄。她翻回前一天的登记，签收栏是自己的笔迹。红绳绕在伞柄上，她挑开活结，钥匙磕在桌沿。

**第二场 · 夜内，失物柜至站台窗，09–24 秒**　她把伞留在桌上，拧动铜钥匙。灯光越过她的手背。柜内是一艘红帆小船，船尾的灯亮着。汽笛从柜里传出来。叶汀捧起它，转身。窗外，一盏同样的灯正靠近站台。

| 秒 | 景别 | 画面和叙事字卡 | 声音设计 |
|---|---|---|---|
| 00–03 | 远景 | 黑伞里一把黄伞。“末班车停开了。” | 雨声先入 |
| 03–06 | 中近景 | 她端详弯柄。“有人把伞，寄存在了昨天。” | 钢琴留空 |
| 06–09 | 大特写 | 红绳和铜钥匙。“伞没上锁。” | 金属亮音 |
| 09–12 | 近景 | 锁眼透光。“上锁的，是十年前的失物柜。” | 留住高音余响 |
| 12–17 | 特写 | 红帆模型。“柜子里，传来一声汽笛。” | 低音先于大船出现 |
| 17–24 | 全景 | 两条船同框。“末班船，到了。” | 弦乐消退，只剩雨声 |

## 导演自审

保留第四镜到第六镜的三次尺度变化。正式摄制前补上归还签字的插入镜、从铁柜取船的连贯动作和墙钟指针的一致性检查。制片版先试映末镜，若观众认不出两船关系，先让铜灯同拍闪一次，再决定是否加对白。标题和虚构标识全程保留。

```bash
python3 skills/callwan-director/scripts/validate.py showcase/callwan-short-drama/storyboard.json
```

<details>
<summary>六格分镜画面提示词</summary>

An original cinematic six-panel storyboard contact sheet, premium graphic novel with hand painted watercolor and sharp ink linework, landscape 3:2 canvas, EXACTLY 2 COLUMNS x 3 ROWS, six equal widescreen 2.25:1 panels edge to edge, touching without gaps, no text no typography anywhere, totally silent. Color script rainy midnight cobalt and teal shadows, warm yellow lights and iconic yellow umbrella, cinematic lighting, urban China, intimate, restrained story about lost property. SAME character throughout: East Asian woman about 32, short dark bob haircut, forest-green utility jacket, cream sweater. Night at a deserted small railway station lost property room with high windows, dark wood counter, analog clock, rain streaks, cinematic hand-illustrated visual development board. Each panel fills its half width and one third height, separate shots, no overlap. Panel 1 top left: wide rainy establishing shot of station at night, woman at warm window, through the glass rows of black umbrellas and one vivid yellow umbrella. Panel 2 top right: medium shot inside, woman in green coat inspecting a folded vivid yellow umbrella with hooked brown handle, her expression surprised. Panel 3 middle left: extreme close-up of her hands carefully untying a red string from the brown curved umbrella handle, tiny brass key attached, macro. Panel 4 middle right: dynamic low shot, her green sleeve as she opens an old teal steel locker with the brass key, amber glow spills out. Panel 5 bottom left: extreme close-up, inside the locker sits a miniature hand-carved wooden boat with tiny red triangular sail and a small round lit brass lantern, light from the lantern on the aged wood. Panel 6 bottom right: shocking final wide shot through glass: same woman gripping the red sail miniature at window in foreground, beyond it the full-sized version of that wooden boat with big vermilion triangular sail is afloat on the flooded railway tracks outside on rainy blue night. Tactile high-end film production art, deep rich shadows. No captions, numbers, no signs, no gutters.

</details>

[返回全部案例](../../docs/gallery-index.md)
