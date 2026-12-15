# 支持的格式

## 文档 :id=documents

CLI 读取 UTF-8 编码的 Markdown（`.md`、`.markdown`）、MDX（`.mdx`）和 HTML（`.html`、`.htm`）。支持 Markdown 内联图片、引用式图片、HTML 图片标签和 Obsidian 嵌入语法。

```md
![Summit](./peak.jpg)
![Summit][peak]
[peak]: ./peak.jpg
<img src="./peak.jpg" alt="Summit">
![[peak.jpg|480]]
```

代码块、行内代码、HTML 注释和 `src={image}` 等动态 JSX 表达式会被跳过。

## 图片 :id=images

CLI 支持 PNG、JPEG、WebP、GIF、SVG、AVIF、BMP、TIFF 和 ICO。JPEG 兼容 `.jpg` 和 `.jpeg`，TIFF 兼容 `.tif` 和 `.tiff`。

- JPEG、PNG、WebP 可以在上传前压缩，CLI 会保留体积更小的版本。
- GIF、SVG 和动画图片保持原样。
- NotePic 使用实际上传内容的哈希值为对象命名。修改压缩参数后，对象名可能发生变化。

[试试离线预览 →](cli.md?id=preview)
