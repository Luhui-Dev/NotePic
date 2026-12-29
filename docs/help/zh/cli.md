# NotePic CLI

## 交给 AI 使用 :id=ai

复制一条指令，粘贴到 Codex、Claude Code 等能操作本地文件的 AI 助手中。上传前，助手会先和你确认范围。

<div class="ai-prompts"></div>

## 安装 :id=install

使用 Python 3.9 或更高版本。建议在虚拟环境中执行以下命令，从源码安装。

```bash
git clone https://github.com/Luhui-Dev/NotePic-CLI.git
cd NotePic-CLI
python -m pip install .
notepic --version
notepic help
```

也可以在 [GitHub Releases](https://github.com/Luhui-Dev/NotePic-CLI/releases) 下载 wheel 安装包。帮助语言默认跟随系统，执行 `notepic config set language zh-CN` 即可固定为简体中文。

## 无需密钥，离线预览 :id=preview

在刚克隆的仓库目录里运行以下命令，预览 README 中 Logo 的链接变化。

```bash
notepic up README.zh-CN.md --env-file .env.example --dry-run
```

改写后的文档输出到终端，不联网、不写文件。预览链接此时可能还打不开。

## 上传图片并保留原稿 :id=upload

先[配置云存储](storage.md)。在自己的 `travel.md` 和 `.env` 所在目录执行以下命令。第一步连接测试可选，会写入一个 1 字节临时对象并尝试删除。

```bash
notepic test --env-file .env
notepic upload travel.md --env-file .env
```

检查新生成的 `travel.oss.md`，用读者的访问权限打开图片链接。失败的图片保留原链接，发布前请检查退出码。

## 命令参考 :id=commands

| 命令或选项 | 用途 |
| --- | --- |
| `notepic help up` | 查看上传选项 |
| `upload`、`up`、`u` | 同一条上传命令的三种写法 |
| `-q 80` | 设置压缩质量为 80 |
| `--process-remote` | 正式上传时同时处理外链图片 |
| `--stdout` | 实际上传并打印文档，重定向时请选择另一个文件 |
| `-i` | 直接改写原文 |

[完整命令参考](https://github.com/Luhui-Dev/NotePic-CLI/blob/main/README.zh-CN.md)
