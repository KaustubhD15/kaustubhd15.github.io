// Kaustubh Darange · portfolio
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Year in footer
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  // Mobile menu
  const menu = $('#menu'), nav = $('#nav');
  function setMenu(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Header border + back-to-top
  const head = $('.site-head'), toTop = $('#toTop');
  const onScroll = () => { const y = window.scrollY; head.classList.toggle('scrolled', y > 8); toTop.classList.toggle('show', y > 900); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Highlight the nav link for the section in view
  const links = new Map($$('#nav a').map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { links.forEach(l => l.classList.remove('active')); const l = links.get(en.target.id); if (l) l.classList.add('active'); } });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => io.observe(s));

  // Journey: click a step to see that role
  const steps = $$('.st[data-xp]');
  function pick(k) {
    steps.forEach(s => { const on = s.dataset.xp === k; s.classList.toggle('sel', on); s.setAttribute('aria-pressed', on); });
    $$('.xpp').forEach(p => p.hidden = p.dataset.for !== k);
  }
  steps.forEach(s => {
    s.addEventListener('click', () => pick(s.dataset.xp));
    s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(s.dataset.xp); } });
  });
  pick('nidaan');

  // Lightbox for certificates and project images
  const lb = $('#lb'), lbImg = $('img', lb), lbCap = $('#lbcap');
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-lb]');
    if (t) { lbImg.src = t.dataset.lb; lbImg.alt = t.dataset.cap || ''; lbCap.textContent = t.dataset.cap || ''; lb.showModal(); return; }
    if (e.target === lb || e.target.id === 'lbclose') lb.close();
  });

  // Project filters
  $$('.f').forEach(f => f.addEventListener('click', () => {
    $$('.f').forEach(x => { x.classList.toggle('on', x === f); x.setAttribute('aria-pressed', x === f); });
    $$('.proj').forEach(p => p.hidden = !(f.dataset.f === 'all' || p.dataset.cat === f.dataset.f));
  }));

  // Resume viewer
  const rv = $('#rv');
  $$('[data-resume-view]').forEach(b => b.addEventListener('click', () => rv.showModal()));
  $('#rv-close').addEventListener('click', () => rv.close());
  rv.addEventListener('click', e => { if (e.target === rv) rv.close(); });

  // Inside the claude.ai preview, files are saved through the viewer's download capability.
  // On the real site (GitHub Pages) these links download normally.
  if (window.claude && typeof window.claude.use === 'function') {
    $$('.rv-open').forEach(a => { a.hidden = true; });
    window.claude.use('downloads').then(dl => {
      if (!dl) return;
      $$('[data-download]').forEach(a => a.addEventListener('click', async e => {
        e.preventDefault();
        try {
          const blob = await (await fetch(a.getAttribute('href'))).blob();
          await dl.save({ filename: a.getAttribute('download') || 'resume.pdf', data: blob });
        } catch (err) { /* viewer declined, or saving is unavailable here */ }
      }));
    });
  }

  // Copy email
  $$('.copy').forEach(b => b.addEventListener('click', () => {
    const done = () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy email', 1800); };
    const select = () => { const r = document.createRange(); r.selectNodeContents($('#mail')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Press Ctrl+C to copy'; };
    if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, select); else select();
  }));
})();
