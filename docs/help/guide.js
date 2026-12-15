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
        const title = document.querySelector('.markdown-section h1')?.textContent;
        document.title = title && title !== 'NotePic 101' ? title + ' · NotePic 101' : 'NotePic 101';
      }),
  ],
};
