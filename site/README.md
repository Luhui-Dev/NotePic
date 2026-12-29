# NotePic 官网与宣传片

GitHub Pages 直接发布主仓 `main` 分支的 `docs/`。默认首页为英文，简体中文在 `zh/`。站内路径相对于当前页面，兼容域名下的 `/NotePic/` 子目录。预览服务只需指向公开目录。

```sh
node site/build.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory docs
```

打开 [英文首页](http://127.0.0.1:4173/) 或 [中文首页](http://127.0.0.1:4173/zh/)。通过 HTTP 预览，以便 Docsify 读取 Markdown。预览时本机地址不发送 GA4 请求。

## 首页

- 首页和帮助中心的模板分别在 `site/home.html` 和 `site/help.html`。语言菜单共用 `site/language.html`，双语文案集中在 `site/copy.json`。运行 `node site/build.mjs` 生成中英文首页和帮助中心入口页，发布时同时带上生成文件。缺少任一语言的模板字段时构建会报错。
- 样式和交互直接改 `docs/style.css` 和 `docs/site.js`。图像及图标来源见 `docs/media/credits.txt`。营销文案中的 CLI 预览数据取自对 `docs/media/travel.webp` 的实际离线预览，压缩比例只适用于该样例。
- [官方插件页面](https://community.obsidian.md/plugins/notepic-oss) 使用 `obsidian://show-plugin?id=notepic-oss`。显示名已改为 NotePic，插件 ID 仍是 `notepic-oss`。桌面端在当前库里展示详情，安装与启用由使用者确认。保留网页版入口，方便浏览器未能唤起应用时使用。
- 插件与 CLI 各自在独立仓库发布。[GitHub 通知设置](https://docs.github.com/en/subscriptions-and-notifications/get-started/configuring-notifications)中选择 Watch → Custom → Releases，保存后可收到发版通知。官网只引导用户选择仓库。
- 发布前检查窄屏导航、语言切换、两端的版本订阅入口、Obsidian 深链接、命令复制和三个视频的播放。运行 `node --check docs/site.js`、`node --check docs/language.js` 和 `node --check docs/help/guide.js`。

## NotePic 101

[英文文档](http://127.0.0.1:4173/help/) 和[中文文档](http://127.0.0.1:4173/help/zh/) 采用 Docsify 4.13.1。旧版 `/101/` 路径仅用于重定向，会保留原有的查询参数和章节。

在 [英文目录](../docs/help) 和 [中文目录](../docs/help/zh) 中，每篇教程对应一对同名的 Markdown 文件。修改现有文章后直接刷新，无需构建。

1. 新增页面时，例如 `backup.md`，在两个目录中各写一份，文件名保持一致。
2. 在两份 `_sidebar.md` 中加上相对链接，例如 `- [备份图片](backup.md)`。搜索插件从侧栏建立索引，按语言分别缓存一小时。
3. 同一节使用相同的固定 ID，例如 `## 本地副本 :id=local` 与 `## Local copies :id=local`。这样切换语言时能保留定位。页面内链接示例为 `[本地副本](backup.md?id=local)`。
4. 检查 `help/#/backup?id=local` 和 `help/zh/#/backup?id=local`。确认搜索、移动端目录和中英文切换。

`vendor/` 中保存了 Docsify 的核心脚本、搜索插件、Vue 主题样式和许可证。升级时从同版本的 npm 包复制 `lib/docsify.min.js`、`lib/plugins/search.min.js`、`lib/themes/vue.css` 及许可证。当前主题去掉了远程字体导入，品牌样式放在 `guide.css`。

## 宣传片

三段分别为 Concept（20 秒）、Obsidian（34 秒）和 CLI（28 秒）。成片使用 1920 × 1080、30 fps、H.264 和 AAC 双声道。画面为品牌动效、插件截图、交互示意与终端演示，配乐在本地合成，没有旁白。

使用 Node.js 22、npm、FFmpeg 和 Chromium。可用环境变量 `CHROME_PATH` 指定本机无头浏览器。画面采用 Avenir Next、苹方与 Menlo，其他平台渲染前请检查字体和换行。

```sh
cd film
npm ci
npm run check
npm run render -- --proof --en
npm run render -- --proof
npm run render -- --en
npm run render
```

- `src/index.tsx` 共用两种语言的分镜，`src/chapters.json` 定义镜头秒数，`score.mjs` 生成配乐。运行 `npm run studio` 预览画面。配乐在导出阶段加入。
- 英文单片在 `docs/films/en/`，中文单片在 `docs/films/`。它们是播放器使用的文件。
- 英文合辑在 `film/out/en/NotePic.mp4`，中文合辑在 `film/out/NotePic.mp4`。校样、中间文件和合辑仅供本地使用，不占用 Pages 的空间。
- 只想导出英文 CLI 片段可运行 `npm run render -- CLI --en`。单片导出不会重建合辑。

## 官网数据统计

官网通过 Google 标签将数据发送到 GA4 的 NotePic Web 数据流。衡量 ID 配置在 `site/home.html` 的 `ga4-measurement-id`。留空时页面不会加载 Google 标签或上报数据。

- **访问量与来源** · 在 GA4 查看页面浏览量、用户数和会话数，在「流量获取」查看会话来源 / 媒介。可给站外推广链接加 `utm_source`、`utm_medium` 和 `utm_campaign`。
- **入口点击** · 在「事件」查看 `click_cli`（CLI 安装与配置）、`click_obsidian`（社区插件页与插件仓库）、`click_github`（主仓与 Issues）。这三个事件分别统计对应入口。GA4 增强型衡量的通用 `click` 可单独查看。

部署后访问官网，依次点击三个入口，在 GA4「实时」或 Tag Assistant 确认 `page_view` 和三个点击事件。 [Google 标签验证说明](https://developers.google.com/tag-platform/gtagjs#verify)
