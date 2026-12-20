(() => {
  const viewer = document.querySelector('#viewer');
  if (!viewer.showModal) return;
  const links = Array.from(document.querySelectorAll('.shots a'));
  const frame = viewer.querySelector('.full-shot');
  const caption = viewer.querySelector('.caption');
  let current = 0;
  let start = null;

  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    frame.src = link.href;
    frame.alt = link.querySelector('img').alt;
    caption.textContent = frame.alt + '　' + (current + 1) + ' / ' + links.length;
    if (!viewer.open) viewer.showModal();
  }

  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
    });
  });
  document.querySelector('#show-gallery').addEventListener('click', () => show(0));
  viewer.querySelector('.prev').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.next').addEventListener('click', () => show(current + 1));
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });
  frame.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive: true});
  frame.addEventListener('touchend', e => {
    if (!start) return;
    const x = e.changedTouches[0].clientX - start.clientX;
    const y = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y)) show(current + (x < 0 ? 1 : -1));
    start = null;
  });
  document.documentElement.classList.add('has-viewer');
})();
