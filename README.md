# 范铭 · Ming Fan

[个人主页](https://xjtu1025-code.github.io/ming-fan-homepage/) · [English](https://xjtu1025-code.github.io/ming-fan-homepage/?lang=en) · [科研项目](./projects.html) · [学术论文](./publications.html) · [专利软著](./patents.html)

首页依次展示个人名片、荣誉奖励、3 项代表性项目和 5 篇代表性论文。荣誉默认显示 5 项，可展开查看全部。点击导航栏「主页」或姓名返回首页，点击「学术履历」可查看个人简介、教育经历、工作经历、研究方向与联系方式。所有页面均支持中英文切换。

## 维护

双击 `index.html` 可离线预览。各页使用相对链接，共用 `style.css`、`site.js` 和 `assets/`。提交到 `main` 后，GitHub Pages 从仓库根目录自动发布。[查看部署记录](https://github.com/xjtu1025-code/ming-fan-homepage/actions)

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页。更换精选项目或论文时，从相应列表页复制完整的列表项，并同步论文的 `data-selected` 标记。 |
| `projects.html` | 只列出主持项目，注明子课题和联合体中的具体职责。按纵向项目和横向项目分组。更新时同步标题与各组的中英文计数。 |
| `publications.html` | 全部论文。年份来自 `time` 标签。`data-area` 中 `mobile`、`software`、`ai` 分别对应移动隐私合规、智能软件安全和人工智能。跨主题论文的标签用空格分隔。 |
| `patents.html` | 专利、软件著作权及对应的公开记录链接。 |
| `profile.html` | 个人简介、教育经历、工作经历、研究方向与联系方式。 |
| `site.js` | 语言切换、移动端菜单、荣誉展开与收起、论文筛选、旧链接跳转。 |

中文正文写在标签内，英文译文写在 `data-en` 属性中。修改公共导航和页脚时请同步 5 个 HTML 文件。发布前检查中英文页面及链接。

## 记录方式

- 荣誉按年度倒序分组，用 `data-featured` 标注默认展示的条目。增减荣誉时同步展开按钮上的总数。荣誉和论文条目均使用纯文本，不设置外链。
- 论文依照会议年份或正式卷期排序，书目信息按出版记录和会议信息核对。没有卷期和页码的在线论文暂列上线日期和 DOI。ConcSpectre 保留 QRS 报告与期刊正式发表两条记录。
- 国际会议及期刊使用 CCF 第七版目录，中文期刊使用 2025 年中文目录分级。专轨和演示论文另标主会等级，工作坊单独列示。
- 论文列表保留原题及全体作者，中文论文附英文译名。关键词检索同时匹配原题、译名、作者、会议或期刊名、CCF 分级和 DOI。
- 获奖论文在引用信息下方标注奖项。会议和期刊各有一条记录时，奖项列在对应的获奖版本下。
- 专利按申请号去重，分别按授权公告日、申请公开日倒序排列。授权记录包含历史授权，已获授权的申请只列一次。公告号和公开号链接至 Google Patents。
- 软件著作权按登记号归档，分别展示已登记和申请中的项目。调整分类时同步页首各组的数量。

首图为 AI 生成的西安钟楼意象插画。姓名采用 [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 的「范铭」两字子集，随附 [SIL Open Font License](./assets/OFL.txt)。改用其他姓名时会自动使用系统字体。
