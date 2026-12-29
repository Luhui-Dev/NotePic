const en = document.documentElement.lang === 'en';
window.$docsify = {
  loadSidebar: true,
  auto2top: true,
  topMargin: 90,
  subMaxLevel: 2,
  themeColor: '#7d2534',
  executeScript: false,
  noEmoji: true,
  search: {
    paths: 'auto',
    namespace: 'notepic-' + document.documentElement.lang,
    placeholder: en ? 'Search the docs' : '搜索文档',
    noData: en ? 'No results' : '未找到相关内容',
    depth: 3,
    maxAge: 3600000,
  },
  plugins: [
    (hook) =>
      hook.doneEach(() => {
        const panel = document.querySelector('.markdown-section .ai-prompts');
        if (panel) renderPrompts(panel);
        const title = document.querySelector('.markdown-section h1')?.textContent;
        document.title = title && title !== 'NotePic 101' ? title + ' · NotePic 101' : 'NotePic 101';
      }),
  ],
};

function renderPrompts(panel) {
  const guide = new URL(en ? '../ai.md' : '../../ai.md', location.href).href;
  const tasks = en ? [
    ['HTML', 'Upload local images in HTML files in this folder and its subfolders. Replace static <img src> links in place and report any srcset or CSS images left unchanged.'],
    ['Markdown', 'Prepare a Markdown article for publication. Ask which file if unclear. Upload local images and save a copy with cloud URLs beside the original.'],
    ['MDX', 'Migrate local images in this blog’s Markdown and MDX posts. Confirm the posts folder, then update links in place throughout it.'],
    ['External links', 'Archive images from external links in a selected article to my storage. List source domains and local images first, then save a new copy.'],
    ['Offline', 'Audit local image references in Markdown, MDX and HTML under this folder. Report missing files and estimated changes. Do not upload or edit anything.'],
  ] : [
    ['HTML', '把当前目录和子目录里 HTML 引用的本地图片上传到云端，直接替换原文中的 img src。列出未处理的 srcset 和 CSS 图片。'],
    ['Markdown', '帮我发布一篇 Markdown 文章。上传本地图片，在原稿旁生成一份使用云端链接的副本。若有多篇，先问我选哪篇。'],
    ['MDX', '帮我迁移博客图片。先确认文章目录，再批量上传其中 Markdown 和 MDX 引用的本地图片，原地更新链接。'],
    ['外链转存', '把指定文章里的外链图片转存到我的云存储。先列出来源域名和会一起上传的本地图片，确认后生成副本。'],
    ['离线检查', '检查当前目录和子目录中 Markdown、MDX、HTML 的本地图片引用，列出缺失文件和预计改动。不要上传或修改文件。'],
  ];
  const label = en ? 'Copy prompt' : '复制指令';
  for (const [title, task] of tasks) {
    const row = document.createElement('div');
    const body = document.createElement('div');
    const heading = document.createElement('strong');
    const button = document.createElement('button');
    heading.textContent = title;
    body.append(heading, task);
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-live', 'polite');
    button.setAttribute('aria-label', label + ' · ' + title);
    const prompt = en
      ? `Use NotePic CLI. ${task}\nRead the official guide first: ${guide}\nCheck installation and configuration. Never show secrets. Confirm scope before any upload or overwrite. Keep source images and report results and failures.`
      : `请使用 NotePic CLI，${task}\n先阅读官方指南：${guide}\n检查安装和配置，勿显示密钥。上传或覆盖前先让我确认范围，保留本地图片，完成后汇报结果和失败项。`;
    let timer;
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(prompt);
        button.textContent = en ? 'Copied!' : '已复制';
        clearTimeout(timer);
        timer = setTimeout(() => { button.textContent = label; }, 2000);
      } catch {
        window.prompt(en ? 'Copy this prompt' : '请手动复制以下指令', prompt);
      }
    };
    row.append(body, button);
    panel.append(row);
  }
  const link = document.createElement('a');
  link.href = guide;
  link.textContent = en ? 'Read the assistant guide (ai.md)' : '查看 AI 使用指南（ai.md）';
  panel.append(link);
}
