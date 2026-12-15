(() => {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const english = document.documentElement.lang === 'en';
  const menu = $('.menu');
  const nav = $('#nav');
  function toggleNav(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute(
      'aria-label',
      english ? (open ? 'Close menu' : 'Open menu') : open ? '关闭导航' : '展开导航',
    );
  }
  menu.addEventListener('click', () => toggleNav(!nav.classList.contains('open')));
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) toggleNav(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggleNav(false);
      menu.focus();
    }
  });

  const player = $('#films');
  const video = $('video');
  all('[data-film]').forEach((link) =>
    link.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !player.showModal) return;
      e.preventDefault();
      if (!player.open) player.showModal();
      all('.playlist a').forEach((item) => {
        if (item.dataset.film === link.dataset.film) {
          item.setAttribute('aria-current', 'true');
          video.setAttribute('aria-label', item.textContent.trim());
        } else item.removeAttribute('aria-current');
      });
      video.src = link.href;
      video.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
    }),
  );
  $('.player-head button').onclick = () => player.close();
  player.addEventListener('click', (e) => {
    if (e.target === player) player.close();
  });
  player.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });

  const panels = all('.demo > *');
  const features = all('.features details');
  features.forEach((feature, i) => {
    feature.querySelector('summary').addEventListener('click', (e) => {
      if (feature.open) e.preventDefault();
    });
    feature.addEventListener('toggle', () => {
      if (!feature.open) return;
      features.forEach((other) => {
        if (other !== feature) other.open = false;
      });
      panels.forEach((panel, n) => (panel.hidden = n !== i));
    });
  });
  const slider = $('.tools input');
  slider.oninput = () => {
    $('.mountain').style.width = $('.tools output').value = slider.value + '%';
  };
  function choices(selector, update) {
    const buttons = all(selector);
    buttons.forEach(
      (button, i) =>
        (button.onclick = () => {
          buttons.forEach((other) => other.setAttribute('aria-pressed', other === button));
          update(i);
        }),
    );
  }
  choices('.tools button', (i) => {
    $('.mountain').style.alignSelf = ['flex-start', 'center', 'flex-end'][i];
  });

  const cmd = $('#cmd');
  const result = $('#result');
  const copy = $('#copy');
  const examples = [
    [cmd.textContent, result.textContent],
    [
      'notepic test --env-file .env',
      english
        ? 'Add your credentials to .env first.\n\nWrite, check and try to delete a one-byte test object. Verify public image access separately.'
        : '需要在 .env 中配置密钥。\n\n写入 1 字节的临时对象，检查后尝试删除。\n图片的公开访问权限需要单独确认。',
    ],
    [
      'notepic upload travel.md --env-file .env',
      english
        ? 'Upload images and update links in a copy.\n\nOriginal  travel.md\nCopy      travel.oss.md'
        : '上传图片并更新副本中的链接。\n\n原稿  travel.md\n副本  travel.oss.md',
    ],
  ];
  let reset;
  choices('.commands button', (i) => {
    [cmd.textContent, result.textContent] = examples[i];
    copy.textContent = english ? 'Copy' : '复制';
  });
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(cmd.textContent);
      copy.textContent = english ? 'Copied' : '已复制';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(cmd);
      copy.textContent = english ? 'Copy manually' : '请手动复制';
    }
    clearTimeout(reset);
    reset = setTimeout(() => (copy.textContent = english ? 'Copy' : '复制'), 2000);
  };
})();
