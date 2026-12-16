# 范铭 · Ming Fan

[个人主页](https://xjtu1025-code.github.io/ming-fan-homepage/) · [English](https://xjtu1025-code.github.io/ming-fan-homepage/?lang=en) · [科研项目](./projects.html) · [学术论文](./publications.html) · [专利软著](./patents.html)

首页展示个人名片、荣誉奖励、3 项代表性项目和 5 篇代表性论文。点击姓名返回首页，页脚的「学术履历」可查看个人简介、教育经历、研究方向与联系方式。所有页面均支持中英文切换。

## 维护

双击 `index.html` 可离线预览。各页使用相对链接，共用 `style.css`、`site.js` 和 `assets/`。提交到 `main` 后，GitHub Pages 从仓库根目录自动发布。[查看部署记录](https://github.com/xjtu1025-code/ming-fan-homepage/actions)

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页。更换精选项目或论文时，从相应列表页复制完整的列表项，并同步论文的 `data-selected` 标记。 |
| `projects.html` | 全部项目。`data-group` 分为 `lead`、`member` 和 `other`。 |
| `publications.html` | 全部论文。年份来自 `time` 标签，方向来自 `data-area`，多个标签用空格分隔。 |
| `patents.html` | 专利、软件著作权及对应的公开记录链接。 |
| `profile.html` | 学术履历、教育、研究方向与联系方式。 |
| `site.js` | 语言切换、移动端菜单、项目与论文筛选、旧链接跳转。 |

中文正文写在标签内，英文译文写在 `data-en` 属性中。修改公共导航和页脚时请同步 5 个 HTML 文件。发布前检查中英文页面及链接。

## 资料来源与整理方式

- [个人简介](https://faculty.xjtu.edu.cn/mingfan/)及[教育经历](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zdylm/995668/list/index.htm)依据学校公开资料编写。英文介绍和项目名称由中文整理翻译。
- [科研项目](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zhym/995655/list/index.htm)列出 17 项，学校另一项目列表列出 11 项。5 项重合，合并后共 23 项。同一腾讯项目的两个编号保留在一行。项目角色按校方栏目归类，未明确角色的 6 项列入其他。日期取自公开记录，未注明结束时间的项目只列起始时间。
- [科研成果](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zhym/995659/list/index.htm)与[论文发表](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zdylm/995662/list/index.htm)中的 55 条文献逐条对应，保留 ConcSpectre 的会议版和期刊版。列表按正式卷期或会议年份排序，题名链接指向出版或会议记录、公开原文。中文论文在英文版保留原题，并附英文译名。研究方向标签便于浏览，部分论文跨多个方向。
- 校方个别记录存在缺漏。WhisperCatcher 的作者以 [ICSE 2026](https://conf.researchr.org/details/icse-2026/icse-2026-research-track/112/WhisperCatcher-Demystifying-Unauthorized-and-Encrypted-Private-Data-Transmission-in-) 为准。网络嵌入论文采用[《信息安全学报》正式题名和年份](https://jcs.iie.ac.cn/ch/reader/view_abstract.aspx?file_no=20210303)，也支持用校方原题搜索。部分年份按 [ICSE 2025](https://doi.org/10.1109/ICSE55347.2025.00062)、[TIFS 第 16 卷](https://doi.org/10.1109/TIFS.2020.3021924)及[第 20 卷](https://doi.org/10.1109/TIFS.2025.3639962)记录核对。
- [校方专利列表](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zlcg/292916/list/index.htm)列出 9 项发明。其中[二进制函数差分分析方法](https://patents.google.com/patent/CN111913718B/zh)与[美国多线程软件抄袭检测专利](https://patents.google.com/patent/US9652601B2/en)按授权公告核对。
- 荣誉参考[学校记录](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zdylm/995670/list/index.htm)、ICSE 2026 和 [ASE 2024](https://conf.researchr.org/info/ase-2024/awards)。本站内容为静态整理，学校后续更新需另行同步。

首图为 AI 生成的西安钟楼意象插画。姓名采用 [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 的「范铭」两字子集，随附 [SIL Open Font License](./assets/OFL.txt)。改用其他姓名时会自动使用系统字体。
