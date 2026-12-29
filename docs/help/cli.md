# NotePic CLI

## Use with AI :id=ai

Copy a prompt into Codex, Claude Code or another assistant with access to your files. It will ask before uploading.

<div class="ai-prompts"></div>

## Install :id=install

Use Python 3.9 or newer in a virtual environment. Run the following commands to install from source.

```bash
git clone https://github.com/Luhui-Dev/NotePic-CLI.git
cd NotePic-CLI
python -m pip install .
notepic --version
notepic help
```

A wheel is also available from [GitHub Releases](https://github.com/Luhui-Dev/NotePic-CLI/releases). Help follows your system language. Run `notepic config set language en` for English.

## Preview without keys :id=preview

Run this inside the cloned repository to preview the link for the README logo.

```bash
notepic up README.zh-CN.md --env-file .env.example --dry-run
```

The rewritten document appears in your terminal. No network access or file writes are required. The preview URL may not exist yet.

## Upload and keep the original :id=upload

[Set up storage](storage.md) first. Run the following commands from the folder containing your own `travel.md` and `.env`. The optional test writes a one-byte object and tries to delete it.

```bash
notepic test --env-file .env
notepic upload travel.md --env-file .env
```

Review `travel.oss.md` and open the image links as a reader. A failed image keeps its old link. Check the exit code before publishing.

## Command reference :id=commands

| Command or option | Effect |
| --- | --- |
| `notepic help up` | List upload options. |
| `upload`, `up`, `u` | Three names for the same command. |
| `-q 80` | Set compression quality to 80. |
| `--process-remote` | Include linked images in an actual upload. |
| `--stdout` | Upload and print the document. Redirect to a different file. |
| `-i` | Modify the source document directly. |

[Full CLI reference](https://github.com/Luhui-Dev/NotePic-CLI#command-reference)
