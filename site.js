// Shared by every page that has a sidebar section list (#toc).
// Scroll-spy: mark the sidebar link of the section nearest the top of the viewport.
(function () {
  const links = Array.from(document.querySelectorAll('#toc a'));
  const secs = Array.from(document.querySelectorAll('.sec[data-nav]'));
  let queued = false;
  function update() {
    queued = false;
    let current = secs[0];
    // 140px: a section counts as current once its heading is in the top part of the screen.
    for (const sec of secs) if (sec.getBoundingClientRect().top <= 140) current = sec;
    // At the very bottom the last section may be too short to reach the line.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2)
      current = secs[secs.length - 1];
    links.forEach(a => a.classList.toggle('on', a.dataset.nav === current.dataset.nav));
  }
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
