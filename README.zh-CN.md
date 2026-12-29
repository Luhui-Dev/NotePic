<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/header-dark-320x96.png">
    <img src="docs/media/header-light-320x96.png" width="280" height="84" alt="NotePic">
  </picture>
</p>
<p align="center">
  <strong>为笔记和文章而生的开源图片管理工具</strong><br>
  写作时，在 Obsidian 里排版、整理图片。发布时，再把图片上传到自己的图床。
</p>
<p align="center">
  <a href="https://community.obsidian.md/plugins/notepic-oss"><strong>安装 Obsidian 插件</strong></a> ·
  <a href="https://luhuidev.com/NotePic/help/zh/#/cli"><strong>上手 NotePic CLI</strong></a>
</p>
<p align="center">
  <a href="https://luhuidev.com/NotePic/zh/">官网</a> ·
  <a href="https://luhuidev.com/NotePic/films/concept.mp4">观看演示</a> ·
  <a href="https://luhuidev.com/NotePic/help/zh/">使用文档</a> ·
  <a href="README.md" lang="en">English</a>
</p>

## NotePic for Obsidian

担心网页失效，可以先把示意图存到本地。想清理旧截图，可以先看看哪些笔记还在用它。**这些操作都不需要配置云存储。**

- **单独调整一张图。** 在笔记里调整图片尺寸和对齐方式，原图和其他位置的显示效果保持不变。
- **保存外链图片。** 批量下载本地副本，笔记中的链接仍指向原网址。
- **整理全库附件。** 查看每张图片被哪些笔记引用，找出库内没有引用的附件。
- **选择要发布的图片。** 在当前笔记中勾选图片，上传成功后，NotePic 会直接更新笔记中对应的链接。

<p align="center">
  <a href="docs/media/current-note-upload.webp"><img src="docs/media/current-note-upload.webp" height="310" alt="在当前笔记中勾选要上传的图片"></a>
  &nbsp;&nbsp;
  <a href="docs/media/vault-cleanup.webp"><img src="docs/media/vault-cleanup.webp" height="310" alt="在全部资产中按文件夹查看未被引用的图片"></a>
</p>

[插件仓库](https://github.com/Luhui-Dev/NotePic-Obsidian) · [桌面版安装与使用](https://luhuidev.com/NotePic/help/zh/#/obsidian) · [观看插件演示](https://luhuidev.com/NotePic/films/obsidian.mp4)

## NotePic CLI

用 **Markdown、MDX 或 HTML** 写文章时，可以在终端处理图片，也可以把这一步接入网站构建流程。先离线预览哪些链接会变化，再上传图片，生成一份使用公网链接的文章副本。

例如，配置好存储后，运行 `notepic up article.md --env-file .env`，原稿旁边会多出一份 `article.oss.md`。副本里的图片链接会像这样变化。

```diff
-![路线图](./images/trail.png)
+![路线图](https://cdn.example.org/markdown/9a2246c6725047e11aae63e9.png)
```

[CLI 仓库](https://github.com/Luhui-Dev/NotePic-CLI) · [试用离线预览](https://luhuidev.com/NotePic/help/zh/#/cli) · [观看 CLI 演示](https://luhuidev.com/NotePic/films/cli.mp4)

## 使用自己的云存储

插件和 CLI 都会在能减小体积时压缩图片，并复用已经上传的相同内容。连接 S3 兼容存储后，还可以使用自己的域名或 CDN 提供图片访问。

[存储配置指南](https://luhuidev.com/NotePic/help/zh/#/storage) 涵盖 Amazon S3、Cloudflare R2、Backblaze B2、阿里云 OSS、腾讯云 COS 和火山引擎 TOS。

---

由 [Luhui Dev](https://luhuidev.com/zh-cn) 开发 · [MIT 许可证](LICENSE)
