# 范铭 · Ming Fan

西安交通大学网络空间安全学院个人学术主页。中文为默认语言，右上角可切换英文。页面包含研究方向、代表论文、荣誉奖励和联系方式。

双击 `index.html` 即可本地预览。图片、字体、样式和脚本都在本目录中，无需安装依赖或启动后端。访问论文和校外链接需要联网。

## 发布到 GitHub Pages

1. 打开 [GitHub 新建仓库](https://github.com/new?name=homepage)，使用仓库名 `homepage`。GitHub Free 用户可选 Public。创建时可留空 README。
2. 在新仓库点击 **uploading an existing file**，或在已有文件的仓库选择 **Add file → Upload files**。把本目录内的 `index.html`、`style.css`、`site.js`、`README.md` 和整个 `assets` 文件夹拖入，提交到 `main`。如果从 ZIP 开始，请先解压。请确认仓库首页直接显示 `index.html` 与 `assets/`，避免多套一层文件夹。
3. 进入 **Settings → Pages**，将 **Source** 设为 **Deploy from a branch**，选择 `main` 和 `/(root)`，点击 **Save**。如果分支名称不同，选择存放网页的实际分支。
4. 部署完成后，在 **Settings → Pages** 查看实际访问地址。仓库名为 `homepage` 时，默认地址为 `https://你的用户名.github.io/homepage/`。在地址后加 `?lang=en` 可直接分享英文版。

若希望使用 `https://你的用户名.github.io/`，新建仓库时改用 `你的用户名.github.io` 作为仓库名。两种方式都使用同一套网页文件。请参阅 GitHub 的[站点类型说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/what-is-github-pages)和[发布源设置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 修改内容

| 想调整的内容 | 修改位置 |
| --- | --- |
| 姓名、职称、单位、邮箱 | `index.html` 中的 `#home`。同步更新 `#contact` 下的邮箱、两个 `mailto:` 链接、页脚和页面标题。英文标题在 `site.js` 中。 |
| 中英文文字 | `index.html` 中标签内为中文，`data-en` 属性为英文。英文版将博士、硕士指导资格合并在一行。 |
| 方向与论文 | 在 `index.html` 的 `.papers` 中复制一个完整的 `<li>…</li>`，修改标题、作者、年份、会议或期刊、DOI 链接。将 `data-area` 设为 `mobile`、`ai` 或 `software`，筛选会自动更新。 |
| 荣誉 | 在 `index.html` 的 `.honors` 内新增或修改列表项。 |
| 配色与图案 | 在 `style.css` 顶部修改颜色变量。首图是 `assets/xian.jpg`，建议替换为约 2:1、主体偏右的横图。印章为 `assets/seal.svg`。 |

个人信息可在[西安交通大学教师主页](https://faculty.xjtu.edu.cn/mingfan/)核对。代表论文选自[学校科研成果列表](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zhym/995659/list/index.htm)和 [DBLP](https://dblp.org/pid/63/6525-2.html)，每篇论文链接到对应出版记录。荣誉参考[校方记录](https://faculty.xjtu.edu.cn/mingfan/zh_CN/zdylm/995670/list/index.htm)、[ICSE 2026](https://conf.researchr.org/details/icse-2026/icse-2026-research-track/112/WhisperCatcher-Demystifying-Unauthorized-and-Encrypted-Private-Data-Transmission-in-) 和 [ASE 2024](https://conf.researchr.org/info/ase-2024/awards)。这是静态页面，内容需要手动更新。

首图为 AI 生成的西安钟楼意象插画。姓名采用 [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 的「范铭」两字子集，随附 [SIL Open Font License](./assets/OFL.txt)。改用其他姓名时会自动使用系统字体。
