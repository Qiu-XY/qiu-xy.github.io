# 邱星宇的科研主页

这是已经发布的静态网站，地址是 https://qiu-xy.github.io/ 。仓库根目录的 `index.html` 就是线上页面。改完后提交到 `main`，GitHub Pages 会从该分支的根目录重新发布，通常一两分钟后生效。

可见文字几乎都在 `index.html`。外观在 `styles.css`，按钮行为在 `site.js`，照片在 `assets/portrait.jpg`。

## 文件对应

| 文件 | 管什么 |
| --- | --- |
| `index.html` | 全部可见内容：姓名、简介、新闻、论文、荣誉、活动、教育、联系、页脚 |
| `styles.css` | 颜色、字体、栏宽、手机布局、照片不裁剪、放大查看器 |
| `site.js` | 深浅色切换、论文 All / First author 筛选、照片放大缩小复位 |
| `assets/portrait.jpg` | 首页照片和点击后的大图，两处用的是同一张 |
| `assets/favicon.svg` | 浏览器标签图标 |
| `assets/*.woff2` | 页面自带字体。Inter 用于导航和标题，Newsreader 用于正文 |
| `robots.txt`、`sitemap.xml` | 搜索引擎。网址不变就不用改 |
| `.nojekyll` | 让 GitHub Pages 按原样发布。不要删除 |
| `LICENSE` | 版式来自 [mldangelo/personal-site](https://github.com/mldangelo/personal-site) 的 MIT 许可 |

## 页面每一块在 `index.html` 的哪里

文件按区块各占一行。用编辑器搜索下面的 `id` 即可定位。

| 页面位置 | 搜索 | 改什么 |
| --- | --- | --- |
| 浏览器标题、搜索摘要、分享卡片 | `<title>`、`meta name="description"`、`og:` | 第 3–5 行。姓名、毕业时间、研究方向变了要一起改 |
| 结构化个人信息 | `application/ld+json` | 第 7 行。姓名、中文名、学校、邮箱、GitHub、Google Scholar |
| 顶部导航 | `<nav` | 第 8 行。About、News、Publications、Honors、Activities、Education、Contact。这里没有姓名缩写 |
| 首屏 | `id="home"` | 第 9 行。英文名、中文名、学校、一句话研究方向、毕业时间、求职状态、邮箱、Scholar、GitHub、照片说明 |
| About me | `id="about"` | 第 10 行。导师、李硕老师、本科、研究方向、代表作、论文总数、毕业与求职 |
| News | `id="news"` | 第 11 行。每条是一个 `<li>`，目前保留最新 5 条 |
| Publications | `id="publications"` | 第 12 行。筛选按钮、篇数、每一篇论文 |
| Honors | `id="honors"` | 第 13 行。每项荣誉一个 `<li>` |
| Activities | `id="activities"` | 第 14 行。每个活动一个 `<li>` |
| Education | `id="education"` | 第 15 行。博士、本科各一条 |
| Contact | `id="contact"` | 第 16 行。求职短句、邮箱、Scholar、GitHub |
| 照片查看器与页脚 | `id="photo-dialog"`、`<footer>` | 第 17 行。查看器标题，以及页脚署名和模板来源 |

李硕老师只写姓名，不要加主页链接。

## 持续更新时要一起改的地方

这些数字和句子是手写的，改一处不会自动改另一处。

### 新增或修改一篇论文

在 `id="paper-list"` 里复制一条 `<article class="publication">`，放在列表中按时间倒序的位置。每篇需要：

- `id="paper-短名"`：页内唯一，News 可以用 `#paper-短名` 链过来。
- `data-role`：第一作者写 `First author`，其余写 `Co-author`。必须和筛选按钮的 `data-filter` 完全一致，First author 按钮才筛得出来。
- `<time datetime="YYYY-MM">`：正式发表年月，显示文字如 `Jun 2026`。
- `.venue`：会议或期刊名。`.venue-badges`：CCF 等级；期刊可写 `SCI · CAS Zone 1 · IF 14.0 (2025)`。影响因子不超过 10 时不写数值。
- `<h3>`：标题。`.authors`：作者，本人姓名用 `<strong>`。
- `.paper-summary`：一两句介绍。`.paper-links`：Paper、Code、DOI、arXiv，每条一个 `<a>`。

列表只放中科院大类一区期刊，或 CCF A/B 类会议。Neurocomputing 的 MGCN 计入 About 的 10 篇，但不放进这个列表。

改完论文后核对这几处：

1. `.publication-count`：现在是 `9 published papers · newest first`，改成列表里实际篇数。
2. About 第三段：`I have published <strong>10 papers</strong>`。10 是全部正式论文，含未列入列表的 MGCN。只有正式论文总数变了才改这里。
3. About 第二段：第一作者代表作句子。新增第一作者论文时把篇名和 venue 加进去。
4. News：需要出现在最近动态里时，在 `id="news"` 顶部加一条，并保持大约 5 条。同一会议同一年的多篇可以合成一条。

### 荣誉

在 `id="honors"` 增加 `<li>`。有月份时写 `<time datetime="2026-10">Oct 2026</time>`，里面用 `<small lang="zh-CN">` 放中文名。国家奖学金目前是 2026 年 10 月。只知道年份时，`datetime` 和显示都只写年份，例如 `2025`。若这条也要出现在 News，再在 News 里手写一条。

### 参加活动

在 `id="activities"` 增加 `<li>`。英文全名和简称放在 `<strong>`，例如 `China National Computer Congress (CNCC 2025)`。中文全名放在 `<small lang="zh-CN">`。地点和身份放在后一个 `<small>`，例如 `Harbin, China · 哈尔滨 · Participant`。没有报告或组织身份时保持 Participant。

### 姓名、邮箱、毕业与求职

邮箱出现在多处，要一起改：首屏 `mailto:`、About 末段、Contact 的 `.email`、第 7 行 JSON 里的 `email`。毕业时间出现在首屏 `.availability`、About 末段、Education 第一条和 Contact 的 `.contact-lede`。

### 照片

替换 `assets/portrait.jpg`，文件名保持不变。首页第 9 行和查看器第 17 行各有一张，`width`、`height` 都是 `2838` 和 `2832`。换了不同比例的照片时，这两处尺寸，以及 `site.js` 第 36 行的 `2838 / 2832`，改成新图的宽高。页面用 `object-fit: contain` 完整显示，不要改回裁剪。

放大、缩小、Fit 和关闭在 `site.js` 第 28–57 行，样式在 `styles.css` 的 `#photo-dialog`。

## 只改样子、不改内容

- 浅色和深色颜色：`styles.css` 第 4–5 行的 `:root` 与 `:root[data-theme=dark]`。
- 首屏照片栏宽度：`.hero-grid` 的第二列，当前是 `min(18rem, 34%)`。更窄的屏幕在文件后部的 `@media` 里。
- 深浅色按钮：`index.html` 第 8 行的 `#theme-toggle`，逻辑在 `site.js` 第 2–16 行。
- 论文筛选：按钮在 `index.html` 的 `.filters`，显示隐藏逻辑在 `site.js` 第 17–27 行。

## 发布

1. 在本仓库修改对应文件。
2. 提交到 `main`。
3. 打开仓库的 Actions，确认 “pages build and deployment” 成功。
4. 访问 https://qiu-xy.github.io/ 。浏览器若仍是旧页面，强制刷新一次。

不要把整个文件夹再套一层上传，也不要直接上传 zip。`index.html` 和 `assets` 必须留在仓库根目录。
