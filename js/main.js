document.documentElement.classList.remove('no-js');
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(hover: none)').matches;

  $$('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));

  /* ---------- Navigation ---------- */
  const nav = $('[data-nav]');
  const toggle = $('[data-nav-toggle]');
  const navLinks = $$('.nav__links a');

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  navLinks.forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
  addEventListener('scroll', () => nav.classList.toggle('is-scrolled', scrollY > 10), { passive: true });

  // highlight the section in view
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => sectionObserver.observe(s));

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      revealObserver.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el, i) => {
    // stagger siblings in the same grid
    const idx = [...el.parentElement.children].filter(c => c.classList.contains('reveal')).indexOf(el);
    el.style.transitionDelay = Math.min(idx, 4) * 90 + 'ms';
    revealObserver.observe(el);
  });

  /* ---------- Hero: find the beautiful side ---------- */
  const hero = $('[data-hero]');
  const beautiful = $('[data-beautiful]');
  const findBtn = $('[data-find]');
  const findText = $('[data-find-text]');
  const hint = $('[data-hint]');
  const live = $('[data-live]');
  const cursor = $('[data-cursor]');

  if (touch) hint.textContent = 'Tap to look around';

  const size = () => hero.getBoundingClientRect();
  const baseRadius = () => { const b = size(); return Math.max(150, Math.min(b.width, b.height) * 0.26); };
  const fullRadius = () => { const b = size(); return Math.hypot(b.width, b.height) * 1.6; };

  let b = size();
  let x = b.width / 2, y = b.height / 2, tx = x, ty = y;
  let r = 0, tr = baseRadius();
  let found = false, travelled = 0, lastMove = 0, lastX = null, lastY = null;
  let heroVisible = true;
  const start = performance.now();
  const findDistance = () => Math.max(2400, innerWidth * 3);

  function point(e) {
    if (found) return;
    const rect = hero.getBoundingClientRect();
    tx = e.clientX - rect.left;
    ty = e.clientY - rect.top;
    if (lastX !== null) travelled += Math.hypot(tx - lastX, ty - lastY);
    lastX = tx; lastY = ty;
    lastMove = performance.now();
    hint.style.opacity = 0;
    if (travelled > findDistance()) reveal();
  }

  function reveal() {
    if (found) return;
    found = true;
    hero.classList.add('is-found');
    findText.textContent = 'You found it.';
    tr = fullRadius();
    beautiful.removeAttribute('aria-hidden');
    $$('[tabindex="-1"]', beautiful).forEach(el => el.removeAttribute('tabindex'));
    findBtn.setAttribute('tabindex', '-1');
    cursor.classList.remove('is-on', 'is-big');
    live.textContent = 'You found it. Keep scrolling to explore TBSL Media.';
  }

  hero.addEventListener('pointermove', point, { passive: true });
  hero.addEventListener('pointerdown', point, { passive: true });
  findBtn.addEventListener('click', reveal);

  if (!touch) {
    hero.addEventListener('pointermove', e => {
      if (found) return;
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cursor.classList.add('is-on');
    }, { passive: true });
    hero.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
    findBtn.addEventListener('pointerenter', () => cursor.classList.add('is-big'));
    findBtn.addEventListener('pointerleave', () => cursor.classList.remove('is-big'));
  }

  // Scrolling past the hero counts as finding it.
  new IntersectionObserver(([e]) => {
    heroVisible = e.isIntersecting;
    if (!e.isIntersecting) reveal();
  }, { threshold: 0 }).observe(hero);

  addEventListener('resize', () => { b = size(); tr = found ? fullRadius() : baseRadius(); });

  function frame(now) {
    if (heroVisible || r < tr - 1) {
      // When nobody is moving, the light wanders by itself — a hint something is hidden.
      if (!found && now - lastMove > 2500 && !reduceMotion) {
        const t = (now - start) / 1000;
        tx = b.width * (0.5 + 0.3 * Math.sin(t * 0.35));
        ty = b.height * (0.52 + 0.2 * Math.sin(t * 0.5 + 1.2));
      }
      const k = reduceMotion ? 1 : found ? 0.06 : 0.12;
      x += (tx - x) * k;
      y += (ty - y) * k;
      r += (tr - r) * (reduceMotion ? 1 : found ? 0.035 : 0.06);
      hero.style.setProperty('--x', x + 'px');
      hero.style.setProperty('--y', y + 'px');
      hero.style.setProperty('--r', r + 'px');
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
