/* ==========================================================================
   Ombra — page UI: loader, header, mobile nav, scroll reveals, parallax
   ========================================================================== */
(function () {
  const O = window.Ombra;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Loader — waits for fonts + window load (max 4s), minimum 1.3s on screen */
  function loader() {
    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      const wait = Math.max(0, (reduce ? 0 : 1500) - (performance.now() - start));
      setTimeout(() => {
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-loaded');
        setTimeout(() => document.body.classList.add('is-ready'), 350);
        setTimeout(() => document.body.classList.add('is-gone'), 1300);
      }, wait);
    };
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.all([fonts, new Promise(r => (document.readyState === 'complete' ? r() : window.addEventListener('load', r)))]).then(finish);
    setTimeout(finish, 4000);
  }

  /* Header solid state + scroll progress + active link */
  function scrollFx() {
    const header = $('#siteHeader'), bar = $('#progress');
    let ticking = false;
    const update = () => {
      const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
      header.classList.toggle('is-solid', y > 24);
      bar.style.transform = `scaleX(${h > 0 ? Math.min(y / h, 1) : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();

    const links = $$('[data-link]');
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(l => l.classList.remove('is-active'));
        const a = map.get(en.target.id); if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* Scroll reveals */
  function reveals() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduce) { items.forEach(i => i.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(i => io.observe(i));
  }

  /* Mobile navigation */
  function mobileNav() {
    const btn = $('#burger'), panel = $('#mobileNav');
    const set = open => {
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      panel.classList.toggle('is-open', open);
      panel.setAttribute('aria-hidden', !open);
      document.body.classList.toggle('nav-open', open);
      panel.inert = !open;
    };
    set(false);
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    panel.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('is-open')) { set(false); btn.focus(); } });
    window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) set(false); });
  }

  /* Hero pointer parallax */
  function parallax() {
    const v = $('.hero__visual');
    if (!v || reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const layers = $$('[data-depth]', v);
    let raf = 0;
    v.closest('.hero').addEventListener('pointermove', e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        layers.forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate3d(${(x * d).toFixed(1)}px,${(y * d).toFixed(1)}px,0)`; });
      });
    });
  }

  function init() { loader(); scrollFx(); reveals(); mobileNav(); parallax(); }
  O.ui = { init };
})();
