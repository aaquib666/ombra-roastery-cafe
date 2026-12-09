/* ==========================================================================
   Ombra — menu: category tabs, filters, search, favourites, detail dialog
   ========================================================================== */
(function () {
  const O = window.Ombra;
  const $ = (s, r = document) => r.querySelector(s);
  const money = n => '$' + n.toFixed(2);
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.8 8 3.6 4.8 6.9 4.8c2 0 3.5 1.1 5.1 3 1.6-1.9 3.1-3 5.1-3 3.3 0 5.1 3.2 4.1 6.3-1.7 4.8-9.2 9.4-9.2 9.4z" stroke-linejoin="round"/></svg>';

  const state = { cat: 'all', diet: new Set(), q: '', fav: new Set(), saved: false };
  const catById = Object.fromEntries(O.CATEGORIES.map(c => [c.id, c]));
  const itemById = Object.fromEntries(O.ITEMS.map(i => [i.id, i]));

  /* ---- persistence (guarded: storage can be unavailable) ---- */
  try { JSON.parse(localStorage.getItem('ombra:fav') || '[]').forEach(id => state.fav.add(id)); } catch (e) {}
  const saveFav = () => { try { localStorage.setItem('ombra:fav', JSON.stringify([...state.fav])); } catch (e) {} };

  const els = {};

  /* ---- templates ---- */
  const tagShort = list => list.map(t => `<span class="tag" title="${O.TAGS[t].label}" aria-label="${O.TAGS[t].label}">${O.TAGS[t].short}</span>`).join('');
  const artOf = (item, alt) => item.img
    ? `<img src="${item.img}" alt="${alt}" loading="lazy" decoding="async" onerror="this.replaceWith(document.createRange().createContextualFragment(Ombra.art(Ombra.ITEMS.find(i=>i.id==='${item.id}').v)))">`
    : O.art(item.v);

  function cardHTML(item, i) {
    const cat = catById[item.c];
    const fav = state.fav.has(item.id);
    return `<article class="card" style="--i:${i};--tint:${cat.tint}" data-id="${item.id}">
      <div class="card__art">
        ${artOf(item, item.n)}
        ${item.b ? `<span class="badge badge--${item.b}">${item.b}</span>` : ''}
        <span class="temp">${cat.temp}</span>
        <button class="fav" type="button" aria-pressed="${fav}" aria-label="Save ${item.n} to favourites" data-fav="${item.id}">${HEART}</button>
      </div>
      <div class="card__body">
        <div class="card__row">
          <h4 class="card__name"><button class="card__open" type="button" aria-haspopup="dialog" data-open="${item.id}">${item.n}</button></h4>
          <span class="card__price">${money(item.p)}</span>
        </div>
        <p class="card__desc">${item.d}</p>
        <div class="card__foot"><div class="tags">${tagShort(item.tg)}</div><span class="card__more" aria-hidden="true">Details →</span></div>
      </div>
    </article>`;
  }

  /* ---- filtering ---- */
  function visibleItems() {
    const q = state.q.trim().toLowerCase();
    return O.ITEMS.filter(it =>
      (state.cat === 'all' || it.c === state.cat) &&
      [...state.diet].every(t => it.tg.indexOf(t) > -1) &&
      (!state.saved || state.fav.has(it.id)) &&
      (!q || (it.n + ' ' + it.d + ' ' + catById[it.c].name).toLowerCase().indexOf(q) > -1)
    );
  }

  function render() {
    const items = visibleItems();
    let n = 0, html = '';
    O.CATEGORIES.forEach(cat => {
      const list = items.filter(i => i.c === cat.id);
      if (!list.length) return;
      html += `<section class="group" aria-labelledby="g-${cat.id}">
        <header class="group__head"><div><h3 class="group__title" id="g-${cat.id}">${cat.name}</h3><p class="group__pair">Pairs with · ${cat.pair}</p></div><p class="group__blurb">${cat.blurb}</p></header>
        <div class="cards">${list.map(i => cardHTML(i, n++)).join('')}</div></section>`;
    });
    els.grid.innerHTML = html;
    els.empty.hidden = items.length > 0;
    els.count.textContent = items.length === 1 ? 'Showing 1 drink' : `Showing ${items.length} drinks`;
  }

  /* ---- tabs ---- */
  function buildTabs() {
    const tabs = [{ id: 'all', name: 'All drinks', n: O.ITEMS.length }].concat(
      O.CATEGORIES.map(c => ({ id: c.id, name: c.name, n: O.ITEMS.filter(i => i.c === c.id).length })));
    els.tabs.innerHTML = tabs.map(t =>
      `<button class="tab" role="tab" id="tab-${t.id}" data-cat="${t.id}" aria-selected="${t.id === state.cat}" tabindex="${t.id === state.cat ? 0 : -1}">${t.name}<sup>${t.n}</sup></button>`
    ).join('') + '<span class="tab-indicator" aria-hidden="true"></span>';
    els.ind = $('.tab-indicator', els.tabs);
    moveIndicator(false);
  }

  function moveIndicator(scroll) {
    const sel = $('.tab[aria-selected="true"]', els.tabs);
    if (!sel) return;
    els.ind.style.setProperty('--x', sel.offsetLeft + 'px');
    els.ind.style.setProperty('--w', sel.offsetWidth + 'px');
    if (scroll) {
      const target = sel.offsetLeft - (els.tabs.clientWidth - sel.offsetWidth) / 2;
      els.tabs.scrollTo({ left: target, behavior: 'smooth' });
    }
  }

  function selectCat(id, focus) {
    state.cat = id;
    els.tabs.querySelectorAll('.tab').forEach(t => {
      const on = t.dataset.cat === id;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus({ preventScroll: true });
    });
    moveIndicator(true);
    render();
    // keep the top of the results in view if the user has scrolled past it
    const top = els.grid.getBoundingClientRect().top + window.scrollY - (document.getElementById('menuBar').offsetHeight + 76 + 90);
    if (window.scrollY > top) window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
  }

  /* ---- chips ---- */
  function buildChips() {
    els.chips.innerHTML = Object.keys(O.TAGS).map(k =>
      `<button class="fchip" type="button" aria-pressed="false" data-diet="${k}">${O.TAGS[k].label}</button>`).join('') +
      `<button class="fchip" type="button" aria-pressed="false" data-saved>${HEART} Saved</button>`;
  }

  /* ---- dialog ---- */
  let lastFocus = null;
  function openModal(id) {
    const item = itemById[id]; if (!item) return;
    const cat = catById[item.c];
    const sizes = O.SIZES[item.sz];
    let idx = sizes.length > 2 ? 1 : 0;
    lastFocus = document.activeElement;
    const panel = els.modalPanel;
    panel.innerHTML = `
      <button class="modal__close" type="button" aria-label="Close" data-close><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
      <div class="modal__art" style="--tint:${cat.tint}">${artOf(item, item.n)}</div>
      <div class="modal__body">
        <p class="modal__cat">${[cat.name, cat.temp !== 'Signature' ? cat.temp : '', item.b && item.b !== 'signature' ? item.b : ''].filter(Boolean).join(' · ')}</p>
        <h3 class="modal__title" id="modalTitle">${item.n}</h3>
        <p class="modal__desc">${item.d}</p>
        <div class="modal__tags">${item.tg.length ? item.tg.map(t => `<span class="tag tag--full">${O.TAGS[t].label}</span>`).join('') : '<span class="tag tag--full">Plant milks available</span>'}</div>
        <fieldset class="sizes" role="radiogroup"><legend>Choose a size</legend>
          ${sizes.map((s, i) => `<button type="button" class="size" role="radio" aria-checked="${i === idx}" data-size="${i}"><b>${s[0]}</b><span>${s[1]}</span></button>`).join('')}
        </fieldset>
        <div class="modal__foot">
          <div><div class="modal__price" id="modalPrice">${money(item.p + sizes[idx][2])}</div></div>
          <p class="modal__pair"><b>Pairs with</b><br>${cat.pair.split(' · ')[0]}</p>
        </div>
      </div>`;
    panel.onclick = e => {
      const sBtn = e.target.closest('[data-size]');
      if (sBtn) {
        idx = +sBtn.dataset.size;
        panel.querySelectorAll('.size').forEach((b, i) => b.setAttribute('aria-checked', i === idx));
        const p = $('#modalPrice', panel);
        p.textContent = money(item.p + sizes[idx][2]);
        p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump');
      }
      if (e.target.closest('[data-close]')) closeModal();
    };
    els.modal.classList.remove('is-closing');
    if (typeof els.modal.showModal === 'function') els.modal.showModal(); else els.modal.setAttribute('open', '');
    document.documentElement.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!els.modal.open) return;
    els.modal.classList.add('is-closing');
    const done = () => {
      els.modal.classList.remove('is-closing');
      if (els.modal.close) els.modal.close(); else els.modal.removeAttribute('open');
      document.documentElement.style.overflow = '';
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reduce ? done() : setTimeout(done, 280);
  }

  /* ---- init ---- */
  function init() {
    els.grid = $('#menuGrid'); els.tabs = $('#tabs'); els.chips = $('#chips'); els.count = $('#menuCount');
    els.empty = $('#menuEmpty'); els.modal = $('#modal'); els.modalPanel = $('#modalPanel');
    buildTabs(); buildChips(); render();

    els.tabs.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) selectCat(t.dataset.cat); });
    els.tabs.addEventListener('keydown', e => {
      const all = [...els.tabs.querySelectorAll('.tab')];
      const i = all.findIndex(t => t === document.activeElement);
      if (i < 0) return;
      let n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % all.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + all.length) % all.length;
      else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = all.length - 1;
      if (n !== null) { e.preventDefault(); selectCat(all[n].dataset.cat, true); }
    });
    window.addEventListener('resize', () => moveIndicator(false));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveIndicator(false));

    els.chips.addEventListener('click', e => {
      const b = e.target.closest('.fchip'); if (!b) return;
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      if (b.dataset.diet) on ? state.diet.add(b.dataset.diet) : state.diet.delete(b.dataset.diet);
      else state.saved = on;
      render();
    });

    let t;
    $('#search').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value; render(); }, 140); });
    $('#resetFilters').addEventListener('click', () => {
      state.diet.clear(); state.q = ''; state.saved = false; $('#search').value = '';
      els.chips.querySelectorAll('.fchip').forEach(c => c.setAttribute('aria-pressed', 'false'));
      selectCat('all');
    });

    els.grid.addEventListener('click', e => {
      const f = e.target.closest('[data-fav]');
      if (f) {
        const id = f.dataset.fav, on = !state.fav.has(id);
        on ? state.fav.add(id) : state.fav.delete(id);
        f.setAttribute('aria-pressed', on); saveFav();
        if (state.saved && !on) setTimeout(render, 350);
        return;
      }
      const o = e.target.closest('[data-open]');
      if (o) openModal(o.dataset.open);
    });

    els.modal.addEventListener('click', e => { if (e.target === els.modal) closeModal(); });
    els.modal.addEventListener('cancel', e => { e.preventDefault(); closeModal(); });

    // subtle pointer tilt on cards (fine pointers only)
    if (window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
      els.grid.addEventListener('pointermove', e => {
        const c = e.target.closest('.card'); if (!c) return;
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `translateY(-6px) perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
      });
      els.grid.addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
    }
  }

  O.menu = { init, open: openModal, close: closeModal };
})();
