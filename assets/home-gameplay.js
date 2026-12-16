(() => {
  const stage = document.querySelector('.showcase');
  const scene = stage.querySelector('.panorama');
  const slides = [...stage.querySelectorAll('[data-slide]')];
  const link = stage.querySelector('.scene-link');
  const picks = [...document.querySelectorAll('.pick')];
  const controls = stage.querySelector('.scenes');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let start;

  function changeScene(to) {
    index = (to + slides.length) % slides.length;
    const active = slides[index];
    const id = active.dataset.slide;
    let art = scene.querySelector('.' + id);
    if (!art) {
      art = document.createElement('img');
      art.alt = '';
      art.className = 'scene ' + id;
      art.src = new URL(id + '.webp', scene.querySelector('.warrior').src).href;
      scene.append(art);
    }
    const show = () => {
      if (slides[index] !== active) return;
      scene.querySelector('.current').classList.remove('current');
      art.classList.add('current');
      link.href = 'heroes.html#' + id;
      link.firstChild.nodeValue = active.getAttribute('aria-label');
      stage.dataset.scene = id;
      for (const dot of slides) dot.setAttribute('aria-pressed', String(dot === active));
    };
    if (art.complete && art.naturalWidth) show();
    else art.addEventListener('load', show, {once: true});
  }
  slides.forEach((button, i) => button.addEventListener('click', () => changeScene(i)));
  for (const button of controls.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => changeScene(index + Number(button.dataset.step)));
  }
  controls.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      changeScene(index + (e.key === 'ArrowRight' ? 1 : -1));
      slides[index].focus({preventScroll:true});
    }
  });
  stage.addEventListener('touchstart', e => { start = e.touches[0]; }, {passive:true});
  stage.addEventListener('touchend', e => {
    if (!start) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    const dy = start.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.7)) changeScene(index + Math.sign(dx));
    start = null;
  }, {passive:true});

  for (const button of picks) {
    button.addEventListener('click', () => {
      for (const other of picks) {
        other.setAttribute('aria-pressed', String(button === other));
        document.getElementById(other.getAttribute('aria-controls')).hidden = other !== button;
      }
    });
  }

  const modal = document.querySelector('.cinema');
  const film = modal.querySelector('video');
  const play = document.querySelector('.play-film');
  play.addEventListener('click', e => {
    if (!modal.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    modal.showModal();
    film.play().catch(() => film.focus());
  });
  modal.querySelector('button').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    film.pause();
    play.focus({preventScroll:true});
  });

  if (!motion.matches) {
    const sparks = stage.querySelector('.embers');
    for (let i=0; i<36; i++) {
      const spark = document.createElement('i');
      spark.style.cssText = 'left:' + Math.random()*98 + '%;bottom:' + Math.random()*55 +
        '%;animation-duration:' + (5+Math.random()*9) + 's;animation-delay:-' +
        Math.random()*14 + 's;--drift:' + (Math.random()*200-20) + 'px';
      sparks.append(spark);
    }
    const watch = new IntersectionObserver(([entry]) => stage.classList.toggle('offscreen', !entry.isIntersecting));
    watch.observe(stage);
  }
})();
