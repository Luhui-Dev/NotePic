# Supported formats

## Documents :id=documents

The CLI reads UTF-8 Markdown (`.md`, `.markdown`), MDX (`.mdx`) and HTML (`.html`, `.htm`). It recognizes Markdown inline and reference images, HTML image tags and Obsidian embeds.

```md
![Summit](./peak.jpg)
![Summit][peak]
[peak]: ./peak.jpg
<img src="./peak.jpg" alt="Summit">
![[peak.jpg|480]]
```

Code blocks, inline code, HTML comments and dynamic JSX values such as `src={image}` are skipped.

## Images :id=images

The CLI recognizes PNG, JPEG, WebP, GIF, SVG, AVIF, BMP, TIFF and ICO files. Both `.jpg` and `.jpeg`, and both `.tif` and `.tiff`, work.

- JPEG, PNG and WebP can be compressed before upload. The CLI keeps the smaller file.
- GIF, SVG and animated images pass through unchanged.
- NotePic names objects using a hash of the bytes it uploads. Changing compression settings may change the object name.

[Try an offline preview →](cli.md?id=preview)
