(() => {
  const bar = document.querySelector('.bar');
  const menu = bar.querySelector('.toggle-nav');
  const panel = bar.querySelector('.nav');
  menu.hidden = false;
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open));
    bar.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => toggle(!bar.classList.contains('open')));
  panel.addEventListener('click', () => toggle(false));
  document.addEventListener('pointerdown', e => {
    if (!bar.contains(e.target)) toggle(false);
  });
  document.addEventListener('focusin', e => {
    if (!bar.contains(e.target)) toggle(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && bar.classList.contains('open')) {
      toggle(false);
      menu.focus();
    }
  });
})();
