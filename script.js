/* ── RIBBON CONTENT ── */
const ribbonItems = ['MADE TO SHIP', '★', 'MADE TO SHIP', '★', 'MADE TO SHIP', '★', 'MADE TO SHIP', '★'];
const track = document.getElementById('ribbonTrack');
[...ribbonItems, ...ribbonItems].forEach(t => {
  const el = document.createElement('span');
  el.className = 'ribbon-item';
  el.textContent = t;
  track.appendChild(el);
});

/* ── SCROLL REVEALS ── */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });

document.querySelectorAll('.stat-item, .section-header, .card, .cta-stamp, .cta-sub, .cta-section .btn-solid')
  .forEach(el => io.observe(el));

/* ── COUNTER ANIMATION ── */
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    let start = 0;
    const step = target / 50;
    const tick = () => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start) + suffix;
      if (start < target) requestAnimationFrame(tick);
    };
    tick();
    counterIO.unobserve(el);
  });
}, { threshold: .5 });

document.querySelectorAll('.stat-num').forEach(el => counterIO.observe(el));
