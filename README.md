# 范铭 · Ming Fan

西安交通大学网络空间安全学院个人学术主页。中文为默认语言，右上角可切换英文。页面包含个人简介、教育经历、研究方向、科研项目、学术论文、荣誉奖励和联系方式。

[中文主页](https://xjtu1025-code.github.io/ming-fan-homepage/) · [English](https://xjtu1025-code.github.io/ming-fan-homepage/?lang=en) · [全部项目](https://xjtu1025-code.github.io/ming-fan-homepage/?view=all#projects) · [全部论文](https://xjtu1025-code.github.io/ming-fan-homepage/?view=all#publications)

双击 `index.html` 即可本地预览。图片、字体、样式和脚本都在本目录中，无需安装依赖或启动后端。访问论文和校外链接需要联网。

## 访问和更新

本站由 GitHub Pages 从本仓库的 `main` 分支根目录发布。修改后将变更提交到该分支，部署结果见 [Actions](https://github.com/xjtu1025-code/ming-fan-homepage/actions)。无需单独上传压缩包。

初次访问显示近期记录。可在项目和论文列表首尾展开全文。搜索和年份筛选覆盖全部论文，包括折叠的条目。链接参数 `?view=all` 可直接展开两个列表，英文版用 `?lang=en&view=all`。

## 修改内容

| 想调整的内容 | 修改位置 |
| --- | --- |
| 姓名、职称、单位、邮箱 | `index.html` 中的 `#home`。同步更新 `#contact` 下的邮箱、两个 `mailto:` 链接、页脚和页面标题。英文标题在 `site.js` 中。 |
| 中英文文字 | `index.html` 中标签内为中文，`data-en` 属性为英文。英文版将博士、硕士指导资格合并在一行。 |
| 简介与教育 | 在 `#about` 和 `#education` 中同步修改中英文信息。 |
| 科研项目 | 复制 `#project-list` 的列表项，更新起止时间、名称、来源和公开编号。`data-group` 的取值为 `lead`（主持）、`member`（参与）或 `other`（其他）。 |
| 方向与论文 | 在 `index.html` 的 `.papers` 中复制一个完整的 `<li>…</li>`，修改标题、作者、年份、会议或期刊、DOI 链接。将 `data-area` 设为 `mobile`、`ai` 或 `software`，多方向用空格分隔。增加 `data-selected` 可归入代表论文。年份下拉列表和记录总数自动更新。 |
| 荣誉 | 在 `index.html` 的 `.honors` 内新增或修改列表项。 |
| 配色与图案 | 在 `style.css` 顶部修改颜色变量。首图是 `assets/xian.jpg`，建议替换为约 2:1、主体偏右的横图。印章为 `assets/seal.svg`。 |

## 资料来源与整理方式

- [个人简介](https://faculty.xjtu.edu.cn/mingfan/)及[教育经历](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zdylm/995668/list/index.htm)依据学校公开资料编写。英文介绍和项目名称由中文整理翻译。
- [科研项目](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zhym/995655/list/index.htm)列出 17 项，学校[项目记录第一页](https://faculty.xjtu.edu.cn/mingfan/zh_CN/kyxm/292918/list/index.htm)和[第二页](https://faculty.xjtu.edu.cn/mingfan/zh_CN/kyxm/292918/list/2.htm)共列出 11 项。5 项重合，合并后共 23 项。同一腾讯项目的两个编号保留在一行。项目角色按校方栏目归类，未明确角色的 6 项列入其他。日期取自公开记录，未注明结束时间的项目只列起始时间。
- [科研成果](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zhym/995659/list/index.htm)与[论文发表](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zdylm/995662/list/index.htm)中的 55 条文献逐条对应，保留 ConcSpectre 的会议版和期刊版。列表按正式卷期或会议年份排序，题名链接指向出版或会议记录、公开原文。中文论文在英文版保留原题，并附英文译名。研究方向标签便于浏览，部分论文跨多个方向。
- 校方个别记录存在缺漏。WhisperCatcher 的作者以 [ICSE 2026](https://conf.researchr.org/details/icse-2026/icse-2026-research-track/112/WhisperCatcher-Demystifying-Unauthorized-and-Encrypted-Private-Data-Transmission-in-) 为准。网络嵌入论文采用[《信息安全学报》正式题名和年份](https://jcs.iie.ac.cn/ch/reader/view_abstract.aspx?file_no=20210303)，也支持用校方原题搜索。部分年份按 [ICSE 2025](https://doi.org/10.1109/ICSE55347.2025.00062)、[TIFS 第 16 卷](https://doi.org/10.1109/TIFS.2020.3021924)及[第 20 卷](https://doi.org/10.1109/TIFS.2025.3639962)记录核对。
- 荣誉参考[学校记录](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zdylm/995670/list/index.htm)、ICSE 2026 和 [ASE 2024](https://conf.researchr.org/info/ase-2024/awards)。本站内容为静态整理，学校后续更新需另行同步。

首图为 AI 生成的西安钟楼意象插画。姓名采用 [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 的「范铭」两字子集，随附 [SIL Open Font License](./assets/OFL.txt)。改用其他姓名时会自动使用系统字体。
