<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/header-dark-320x96.png">
    <img src="docs/media/header-light-320x96.png" width="280" height="84" alt="NotePic">
  </picture>
</p>
<p align="center">
  <strong>Open-source image management for notes and articles</strong><br>
  Organize images in Obsidian as you write. Publish them to your own storage when you’re ready.
</p>
<p align="center">
  <a href="https://community.obsidian.md/plugins/notepic-oss"><strong>Install in Obsidian</strong></a> ·
  <a href="https://github.com/Luhui-Dev/NotePic-CLI#quick-start"><strong>Get started with the CLI</strong></a>
</p>
<p align="center">
  <a href="https://luhuidev.com/NotePic/">Website</a> ·
  <a href="https://luhuidev.com/NotePic/films/en/concept.mp4">Watch the demo</a> ·
  <a href="https://luhuidev.com/NotePic/help/">Documentation</a> ·
  <a href="README.zh-CN.md" lang="zh-CN">简体中文</a>
</p>

## NotePic for Obsidian

Keep a diagram handy even if the original page disappears. Find out where a screenshot is used before you delete it. **No cloud account is required** for these tasks.

- **Adjust one image at a time.** Resize or align an image in your note without changing the original file or its appearance elsewhere.
- **Save linked images.** Download local copies in batches. The links in your note still point to their original URLs.
- **Review your vault.** See which notes reference each image and find attachments with no references in the vault.
- **Publish a selection.** Choose the images to upload. NotePic updates their links directly in the current note after each successful upload.

<p align="center">
  <a href="docs/media/current-note-upload-en.webp"><img src="docs/media/current-note-upload-en.webp" height="310" alt="Select images to upload from the current note"></a>
  &nbsp;&nbsp;
  <a href="docs/media/vault-cleanup-en.webp"><img src="docs/media/vault-cleanup-en.webp" height="310" alt="Review unreferenced images by folder across the vault"></a>
</p>

[Plugin repository](https://github.com/Luhui-Dev/NotePic-Obsidian) · [Desktop setup](https://luhuidev.com/NotePic/help/#/obsidian) · [Watch the plugin demo](https://luhuidev.com/NotePic/films/en/obsidian.mp4)

## NotePic CLI

Publish images from **Markdown, MDX, and HTML** in a terminal or as part of a site build. Preview link changes offline, then upload the images and save a copy of your article with public URLs.

For example, running `notepic up article.md --env-file .env` with your storage configured writes `article.oss.md` alongside the original. Here’s how a local image link might look in that copy.

```diff
-![Trail map](./images/trail.png)
+![Trail map](https://cdn.example.org/markdown/9a2246c6725047e11aae63e9.png)
```

[CLI repository](https://github.com/Luhui-Dev/NotePic-CLI) · [Try an offline preview](https://luhuidev.com/NotePic/help/#/cli) · [Watch the CLI demo](https://luhuidev.com/NotePic/films/en/cli.mp4)

## Bring your own storage

Both tools compress images when it saves space and reuse identical uploads. Connect an S3-compatible bucket and serve images from your own domain or CDN.

[Storage setup](https://luhuidev.com/NotePic/help/#/storage) covers Amazon S3, Cloudflare R2, Backblaze B2, Alibaba Cloud OSS, Tencent Cloud COS, and Volcengine TOS.

---

Made by [Luhui Dev](https://luhuidev.com/en) · [MIT license](LICENSE)
