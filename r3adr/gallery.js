(() => {
  'use strict';
  const area = document.getElementById('screens');
  const picker = area.querySelector('.picker');
  const tabs = Array.from(picker.querySelectorAll('button'));
  const prev = area.querySelector('.prev');
  const next = area.querySelector('.next');
  const viewer = document.querySelector('dialog');
  const image = document.getElementById('big');
  const count = document.getElementById('count');
  const label = document.getElementById('title');
  const rails = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
  const animated = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let active = rails[0];
  let position = 0;
  function update() {
    const overflow = active.scrollWidth > active.clientWidth + 2;
    prev.parentElement.style.visibility = overflow ? 'visible' : 'hidden';
    prev.disabled = active.scrollLeft < 2;
    next.disabled = active.scrollLeft + active.clientWidth >= active.scrollWidth - 2;
  }
  function select(i) {
    active = rails[i];
    rails.forEach((rail, j) => {
      rail.hidden = i !== j;
      tabs[j].setAttribute('aria-pressed', String(i === j));
    });
    update();
  }
  function move(direction) {
    const edge = active.getBoundingClientRect().left;
    const items = Array.from(active.children);
    if (direction < 0) items.reverse();
    const target = items.find(item => (item.getBoundingClientRect().left - edge) * direction > 6);
    if (target) active.scrollBy({
      left: target.getBoundingClientRect().left - edge - 3,
      behavior: animated.matches ? 'smooth' : 'auto'
    });
  }
  function show(i) {
    const n = active.children.length;
    position = (i + n) % n;
    const link = active.children[position];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    count.textContent = (position + 1) + ' / ' + n;
    label.textContent = active.getAttribute('aria-label') + ' · ' + image.alt;
  }
  tabs.forEach((button, i) => {
    button.addEventListener('click', () => select(i));
    const rail = rails[i];
    rail.addEventListener('scroll', update, {passive: true});
    Array.from(rail.children).forEach((link, j) => {
      link.addEventListener('click', e => {
        if (!viewer.showModal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        show(j);
        viewer.showModal();
      });
    });
  });
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  area.addEventListener('load', update, true);
  window.addEventListener('resize', update, {passive: true});
  viewer.querySelector('#close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.prev').addEventListener('click', () => show(position - 1));
  viewer.querySelector('.next').addEventListener('click', () => show(position + 1));
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      show(position + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('click', e => {
    if (e.target === viewer) viewer.close();
  });
  let start;
  image.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive: true});
  image.addEventListener('touchend', e => {
    if (!start || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) show(position + (dx < 0 ? 1 : -1));
    start = null;
  }, {passive: true});
  document.documentElement.classList.add('js');
  select(0);
})();
