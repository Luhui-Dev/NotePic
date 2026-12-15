(() => {
  const picker = document.querySelector('.language');
  const links = picker.querySelectorAll('a');
  function preserveSection() {
    links.forEach((link) => (link.hash = location.hash));
  }
  preserveSection();
  window.addEventListener('hashchange', preserveSection);

  document.addEventListener('click', (event) => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
  });
  picker.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  picker.querySelector('[aria-current="page"]').addEventListener('click', (event) => {
    event.preventDefault();
    picker.open = false;
    picker.querySelector('summary').focus();
  });
})();
