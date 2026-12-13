(() => {
  // Подсветка текущего раздела в оглавлении статьи.
  const links = [...document.querySelectorAll('.contents a[href^="#"]')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const map = new Map(links.map(a => [document.getElementById(a.hash.slice(1)), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { links.forEach(a => a.classList.remove('on')); map.get(e.target)?.classList.add('on'); }
  }), {rootMargin: '-80px 0px -70% 0px'});
  map.forEach((_, h) => h && io.observe(h));
})();
