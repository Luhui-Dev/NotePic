<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/header-dark-320x96.png">
    <img src="docs/media/header-light-320x96.png" width="240" height="72" alt="NotePic">
  </picture>
</p>

# NotePic

> Manage images in Obsidian and publish Markdown, MDX and HTML with NotePic CLI.

[![License](https://img.shields.io/github/license/Luhui-Dev/NotePic)](LICENSE)

**Made by [@LuhuiDev](https://luhuidev.com)**

在 Obsidian 里调整图片尺寸、保存外链副本、查找未引用附件。发布时，NotePic 支持将文档中的本地图片压缩、去重并上传到任意 S3 兼容存储，然后将原文中的图片链接更新为公网 URL。

这个仓库是 NotePic 的产品入口和文档首页。拆分后的源码、发布包和安装说明分别维护在独立仓库中。

官网由 GitHub Pages 从 `main` 分支的 `docs/` 目录发布。[English](https://luhuidev.com/NotePic/) · [简体中文](https://luhuidev.com/NotePic/zh/) · [NotePic 101](https://luhuidev.com/NotePic/help/zh/) · [官网和视频维护说明](site/README.md)

## 项目矩阵

| 项目                 | 仓库                                                                                | 适合场景                                                     | 入口          |
| -------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------- |
| NotePic CLI      | [Luhui-Dev/NotePic-CLI](https://github.com/Luhui-Dev/NotePic-CLI)           | 批量处理 Markdown / MDX / HTML，适合脚本、CI、站点构建流程   | `notepic upload` |
| NotePic for Obsidian | [Luhui-Dev/NotePic-Obsidian](https://github.com/Luhui-Dev/NotePic-Obsidian) | 笔记配图排版、批量下载、上传和全库引用检查 | Obsidian 插件 |

两个实现共享同一套对象命名约定。

```text
<prefix>/<sha256[:24]>.<ext>
```

两端使用相同的桶和前缀，且实际上传的字节与扩展名相同时，可以复用已有对象。

这套约定（对象命名、URL 构造、文档语法解析）连同版本规则，定义在 [PROTOCOL.md](PROTOCOL.md) 中。两端各自暴露一个 `PROTOCOL_VERSION` 常量，发布前必须保持一致。

## 能解决什么

- 把 `![](...)`、`<img src="...">`、引用式图片定义和 Obsidian `![[...]]` 图片统一迁移到 S3 兼容存储。
- 上传前压缩 JPEG、PNG、WebP，GIF / SVG / 动画图保持原样。
- 用内容哈希作为对象名，重复图片天然去重。
- 跳过代码块、行内代码、HTML 的 `script/style/pre/code` 等不该改写的区域。
- 支持自定义 Bucket 前缀和 CDN / 自定义域名。

## 快速选择

如果你要处理一批文章或把图片上传接入发布流水线，用 [NotePic CLI](https://github.com/Luhui-Dev/NotePic-CLI)。

如果你主要在 Obsidian 里写笔记，用 [NotePic for Obsidian](https://github.com/Luhui-Dev/NotePic-Obsidian)，也可以直接打开 [Obsidian 官方插件页](https://community.obsidian.md/plugins/notepic-oss)。

## 对象存储配置

CLI 从环境变量读取配置；Obsidian 插件从插件设置页读取配置。字段含义保持一致。

| 配置                   | 说明                                                       |
| ---------------------- | ---------------------------------------------------------- |
| Access Key ID / Secret | 存储服务的访问密钥                                      |
| Endpoint               | 存储服务的 API 地址，部分预设可根据地域自动生成 |
| Bucket                 | 目标 Bucket 名称                                           |
| Prefix                 | 可选，对象名前缀，例如 `markdown`                          |
| Custom Domain / CDN    | 可选，用于生成最终图片 URL                                 |

建议为 NotePic 创建专用访问密钥，并把权限限制到目标 Bucket 的对象读写范围。不要把 AccessKey 提交到 Git。

## 官网数据统计

官网通过 Google 标签将数据发送到 GA4 的 NotePic Web 数据流。衡量 ID 配置在 `site/home.html` 的 `ga4-measurement-id`。留空时页面不会加载 Google 标签或上报数据。

- **访问量与来源** · 在 GA4 查看页面浏览量、用户数和会话数，在「流量获取」查看会话来源 / 媒介。可给站外推广链接加 `utm_source`、`utm_medium` 和 `utm_campaign`。
- **入口点击** · 在「事件」查看 `click_cli`（CLI 安装与配置）、`click_obsidian`（社区插件页与插件仓库）、`click_github`（主仓与 Issues）。这三个事件分别统计对应入口。GA4 增强型衡量的通用 `click` 可单独查看。

部署后访问官网，依次点击三个入口，在 GA4「实时」或 Tag Assistant 确认 `page_view` 和三个点击事件。 [Google 标签验证说明](https://developers.google.com/tag-platform/gtagjs#verify)

## License

MIT
