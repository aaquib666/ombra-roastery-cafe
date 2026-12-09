/* Ombra — bootstrap */
(function () {
  const O = window.Ombra;
  const money = n => '$' + n.toFixed(2);

  // Hero illustration
  document.getElementById('heroArt').innerHTML =
    O.art({ t: 'cup', a: '#d4aa7c', f: '#f6ead7', x: 'art', h: 1 });

  // Marquee (duplicated for a seamless loop)
  const words = ['Single origin', 'Cold brew', 'Matcha', 'Fresh juice', 'Small batch', 'Oat milk', 'Loose-leaf tea', 'Hot chocolate', 'Signature drinks'];
  const row = words.map(w => `<span>${w}</span>`).join('');
  document.getElementById('marquee').innerHTML = row + row;

  // Signature showcase
  const tint = '#ead6c4';
  const picks = ['ombra-ember', 'golden-hour', 'lavender-cloud'].map(id => O.ITEMS.find(i => i.id === id));
  document.getElementById('sigGrid').innerHTML = picks.map((it, i) => `
    <button class="sig reveal" type="button" style="--d:${i * .12}s" data-sig="${it.id}" aria-haspopup="dialog">
      <div class="sig__art">${O.art(it.v)}</div>
      <div class="sig__meta"><h3 class="sig__name">${it.n}</h3><span class="sig__price">${money(it.p)}</span></div>
      <p class="sig__desc">${it.d}</p>
      <span class="sig__cta">Discover <span aria-hidden="true">→</span></span>
    </button>`).join('');
  document.getElementById('sigGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-sig]'); if (b) O.menu.open(b.dataset.sig);
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  O.menu.init();
  O.ui.init();
})();
