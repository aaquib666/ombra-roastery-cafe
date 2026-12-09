/* ==========================================================================
   Ombra — procedural beverage illustrations (inline SVG)
   Ombra.art(preset) -> SVG markup string
   ========================================================================== */
(function () {
  const O = window.Ombra;
  let counter = 0;

  const GLASS = 'M58 38H142L132 168Q131 176 123 176H77Q69 176 68 168Z';
  const TUMBLER = 'M50 66H150L141 166Q140 175 131 175H69Q60 175 59 166Z';
  const INK = '#5a4636';
  const asArray = x => (Array.isArray(x) ? x : x ? [x] : []);

  const FRUIT = {
    orange:     ['#f59b1b', '#ffc45a'],
    lemon:      ['#f2cf2f', '#fbeb8e'],
    lime:       ['#7cb342', '#c8e38f'],
    peach:      ['#f08c4a', '#ffc79a'],
    watermelon: ['#4aa456', '#f2566a'],
    pineapple:  ['#d9a21a', '#f8df66']
  };

  function slice(cx, cy, r, kind) {
    const c = FRUIT[kind] || FRUIT.lemon;
    let segs = '';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      segs += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * (r - 4)).toFixed(1)}" y2="${(cy + Math.sin(a) * (r - 4)).toFixed(1)}"/>`;
    }
    return `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${c[0]}"/><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="${c[1]}"/>` +
      `<g stroke="#fff" stroke-opacity=".7" stroke-width="1.4">${segs}</g></g>`;
  }

  function mintLeaves(x, y) {
    return `<g fill="#5f9e4f"><ellipse cx="${x}" cy="${y}" rx="11" ry="6" transform="rotate(-35 ${x} ${y})"/>` +
      `<ellipse cx="${x + 12}" cy="${y - 4}" rx="11" ry="6" fill="#74b261" transform="rotate(-70 ${x + 12} ${y - 4})"/>` +
      `<ellipse cx="${x - 8}" cy="${y + 2}" rx="10" ry="5.5" fill="#4d8a40" transform="rotate(-5 ${x - 8} ${y + 2})"/></g>`;
  }

  function steam(baseY) {
    const p = (x, d) => `<path class="steam" style="animation-delay:${d}s" d="M${x} ${baseY}c-9-10 9-16 0-28s9-16 0-26"/>`;
    return `<g fill="none" stroke-linecap="round" stroke-width="3.2">${p(82, 0)}${p(100, .5)}${p(118, 1)}</g>`;
  }

  function shadow(w) {
    return `<ellipse cx="100" cy="181" rx="${w}" ry="6" fill="#2a1c15" opacity=".14"/>`;
  }

  /* ---------- Cup & saucer ---------- */
  function cup(v, id) {
    const foamR = v.x === 'dot' ? 16 : v.f ? 41 : 0;
    const foamRy = v.x === 'dot' ? 3.6 : 6.4;
    let top = '';
    if (v.f) top += `<ellipse cx="100" cy="93" rx="${foamR}" ry="${foamRy}" fill="${v.f}"/>`;
    if (v.x === 'art') top += `<path d="M100 91.5c-5-6-14-1-9 5l9 6 9-6c5-6-4-11-9-5z" fill="${v.a}" opacity=".55" transform="translate(0 -3) scale(1 .62) translate(0 55)"/>`;
    if (v.x === 'cocoa') top += `<g fill="#3a2013" opacity=".35"><circle cx="86" cy="92" r="1.6"/><circle cx="97" cy="95" r="1.6"/><circle cx="108" cy="91" r="1.6"/><circle cx="115" cy="96" r="1.6"/><circle cx="92" cy="89" r="1.4"/><circle cx="104" cy="94" r="1.4"/></g>`;
    if (v.x === 'mint') top += mintLeaves(100, 90);
    const k = v.k || 1;
    return `<defs><linearGradient id="${id}b" x1="0" x2="1"><stop offset="0" stop-color="#fffdf9"/><stop offset=".55" stop-color="#f4ede2"/><stop offset="1" stop-color="#ddd2c1"/></linearGradient></defs>` +
      shadow(66) +
      `<g transform="translate(100 172) scale(${k}) translate(-100 -172)">` +
      `<ellipse cx="100" cy="166" rx="64" ry="10" fill="#f4ede2"/><ellipse cx="100" cy="164" rx="52" ry="6.5" fill="#e4d9c9"/>` +
      `<path d="M146 104c26-5 30 27 1 35" fill="none" stroke="#5a4636" stroke-opacity=".2" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M146 104c26-5 30 27 1 35" fill="none" stroke="#efe6d9" stroke-width="7.5" stroke-linecap="round"/>` +
      `<path d="M48 92h104c0 40-20 68-52 68S48 132 48 92z" fill="url(#${id}b)"/>` +
      `<path d="M60 104c2 22 12 38 28 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>` +
      `<ellipse cx="100" cy="92" rx="52" ry="10" fill="#efe6d9"/><ellipse cx="100" cy="93" rx="46" ry="8" fill="${v.a}"/>` +
      top +
      (v.h ? steam(76) : '') + `</g>`;
  }

  /* ---------- Mug ---------- */
  function mug(v, id) {
    let top = '';
    if (v.x === 'cream') {
      top += `<path d="M62 68C60 44 80 34 98 34S136 44 134 68Z" fill="#fffaf0" stroke="#eadcc4" stroke-width="1.5"/>` +
        `<path d="M72 56c14-8 36-8 50 0M78 46c10-5 26-5 36 0" fill="none" stroke="#eadcc4" stroke-width="1.6" stroke-linecap="round"/>` +
        `<g fill="#6a3b22" opacity=".45"><circle cx="90" cy="44" r="1.4"/><circle cx="104" cy="40" r="1.4"/><circle cx="112" cy="50" r="1.4"/><circle cx="96" cy="53" r="1.4"/></g>`;
    }
    if (v.x === 'marsh') {
      top += `<g fill="#fffaf0" stroke="#eadcc4" stroke-width="1.2"><rect x="68" y="50" width="24" height="20" rx="7" transform="rotate(-8 80 60)"/><rect x="96" y="46" width="26" height="22" rx="7" transform="rotate(6 109 57)"/><rect x="84" y="38" width="22" height="20" rx="7" transform="rotate(-3 95 48)"/></g>`;
    }
    const topY = v.x ? 32 : 66;
    const m = v.m || '#b5593a';
    return `<defs><linearGradient id="${id}b" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient></defs>` +
      shadow(62) +
      `<path d="M144 86c34-6 36 48 0 54" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="12.5" stroke-linecap="round"/>` +
      `<path d="M144 86c34-6 36 48 0 54" fill="none" stroke="${m}" stroke-width="10" stroke-linecap="round"/>` +
      `<rect x="50" y="64" width="96" height="108" rx="18" fill="${m}"/>` +
      `<rect x="50" y="64" width="96" height="108" rx="18" fill="url(#${id}b)"/>` +
      `<path d="M62 86v66" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>` +
      `<ellipse cx="98" cy="66" rx="48" ry="9" fill="${m}"/><ellipse cx="98" cy="66" rx="48" ry="9" fill="#fff" opacity=".35"/><ellipse cx="98" cy="67" rx="42" ry="7" fill="${v.a}"/>` +
      top + (v.h ? steam(topY - 6) : '');
  }

  /* ---------- Glass / tumbler ---------- */
  function glass(v, id, tumbler) {
    const P = tumbler ? TUMBLER : GLASS;
    const top = tumbler ? 66 : 38;
    const level = top + (tumbler ? 8 : 14);
    const xs = asArray(v.x);
    const has = n => xs.indexOf(n) > -1;
    const sp = v.sp;
    const stops = sp
      ? `<stop offset="0" stop-color="${v.a}"/><stop offset="${sp}" stop-color="${v.a}"/><stop offset="${sp + .06}" stop-color="${v.b}"/><stop offset="1" stop-color="${v.b}"/>`
      : `<stop offset="0" stop-color="${v.a}"/><stop offset="1" stop-color="${v.b || v.a}"/>`;

    let ice = '';
    if (has('ice')) {
      const spots = tumbler ? [[66, 86, 14], [100, 96, -10], [78, 124, 20], [110, 136, 6], [92, 156, -14]] : [[76, 64, 14], [104, 82, -12], [80, 112, 20], [108, 130, 8], [88, 152, -10]];
      ice = spots.map(s => `<rect x="${s[0]}" y="${s[1]}" width="26" height="26" rx="6" transform="rotate(${s[2]} ${s[0] + 13} ${s[1] + 13})" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-opacity=".75" stroke-width="1.4"/>`).join('');
    }
    const bubbles = has('bubbles') ? `<g fill="#fff" fill-opacity=".6"><circle cx="82" cy="140" r="3"/><circle cx="104" cy="120" r="2.4"/><circle cx="122" cy="150" r="3.2"/><circle cx="96" cy="92" r="2"/><circle cx="114" cy="104" r="2.6"/></g>` : '';
    const berries = has('berry') ? `<g><circle cx="84" cy="${top + 6}" r="7" fill="#c2185b"/><circle cx="100" cy="${top + 1}" r="7" fill="#a31250"/><circle cx="114" cy="${top + 7}" r="6" fill="#d81b60"/></g>` : '';
    let straw = '';
    if (v.s) {
      straw = `<path d="M118 ${top - 26}L100 ${tumbler ? 150 : 160}" stroke="${v.s}" stroke-width="6.5" stroke-linecap="round"/><path d="M118 ${top - 26}L100 ${tumbler ? 150 : 160}" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 9"/>`;
    }
    let cream = '';
    if (has('cream')) {
      cream = `<path d="M60 ${top + 2}C58 ${top - 16} 80 ${top - 22} 100 ${top - 22}S142 ${top - 16} 140 ${top + 2}Z" fill="#fffaf0" stroke="#eadcc4" stroke-width="1.5"/>` +
        `<path d="M72 ${top - 8}c16-6 40-6 56 0M82 ${top - 16}c10-4 26-4 36 0" fill="none" stroke="#eadcc4" stroke-width="1.6" stroke-linecap="round"/>` +
        (has('cherry') ? `<circle cx="100" cy="${top - 25}" r="7" fill="#c62828"/><path d="M100 ${top - 31}c2-6 7-8 10-8" stroke="#4d7a3a" stroke-width="2" fill="none" stroke-linecap="round"/>` : '');
    }
    const fruit = Object.keys(FRUIT).find(f => has(f));
    const fruitMarkup = fruit ? slice(146, top + 4, 18, fruit) : '';
    const mint = has('mint') ? mintLeaves(78, top - 6) : '';

    return `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>` +
      `<clipPath id="${id}c"><path d="${P}"/></clipPath></defs>` +
      shadow(tumbler ? 56 : 48) +
      `<g clip-path="url(#${id}c)"><rect x="40" y="${level}" width="120" height="${190 - level}" fill="url(#${id}g)"/>` +
      `<rect x="40" y="${level}" width="120" height="3" fill="#fff" fill-opacity=".28"/>${ice}${bubbles}</g>` +
      straw +
      `<path d="${P}" fill="#fff" fill-opacity=".14" stroke="${INK}" stroke-opacity=".28" stroke-width="2"/>` +
      `<path d="M${tumbler ? 62 : 70} ${top + 14}L${tumbler ? 68 : 76} ${tumbler ? 156 : 158}" stroke="#fff" stroke-opacity=".5" stroke-width="4.5" stroke-linecap="round"/>` +
      cream + berries + mint + fruitMarkup;
  }

  O.art = function (v, label) {
    const id = 'a' + ++counter;
    const body = v.t === 'cup' ? cup(v, id) : v.t === 'mug' ? mug(v, id) : glass(v, id, v.t === 'tumbler');
    return `<svg class="drink-art" viewBox="0 0 200 200" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  };
})();
