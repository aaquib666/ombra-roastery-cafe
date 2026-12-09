# ☕ Ombra Coffee Roasters — Café & Beverage Menu

A fast, elegant, single-page website for **Ombra**, a specialty coffee roastery and café. Visitors can read the brand story, discover signature drinks, and browse a fully interactive beverage menu with category tabs, dietary filters, live search, favourites and detailed drink pop-ups.

Built with **pure HTML, CSS and vanilla JavaScript** — no frameworks, no build step, no dependencies. Just open `index.html`.

---

## ✨ Features

- **Interactive beverage menu** — 57 drinks across 8 categories: Hot Coffee, Iced Coffee, Tea, Hot Chocolate, Shakes & Smoothies, Fresh Juices, Cold Refreshments and Signature Beverages
- **Smart filters** — Vegan, Dairy-free, Caffeine-free and No-added-sugar chips that combine with category tabs
- **Live search** across drink names, descriptions and categories, with a friendly empty state
- **Favourites** — save drinks with a heart and filter to "Saved" (remembered between visits via `localStorage`)
- **Drink detail dialog** — accessible native `<dialog>` with sizes and details for every drink
- **Signature showcase** — a highlighted section for the café's three most-loved creations
- **Hand-drawn SVG drink illustrations** generated in code (cups, mugs, glasses, tumblers), with optional photo support and automatic fallback
- **Polished motion** — animated loader, scroll-reveal sections, scroll-progress bar, hero parallax, sliding tab indicator and a marquee ribbon
- **Fully responsive** with a mobile slide-out navigation
- **Accessibility-minded** — skip link, semantic landmarks, ARIA tabs/roles, keyboard navigation, focus management, live-region result counts and `prefers-reduced-motion` support
- **SEO-ready** — descriptive title and meta description, theme colour and inline SVG favicon

## 🗂️ Project structure

```
Ombra Roastery & Café/
├── index.html        # Page markup and all content sections
├── css/
│   └── styles.css    # Design system, layout, animations, responsive rules
└── js/
    ├── data.js       # Menu categories, dietary tags and all drink data
    ├── art.js        # SVG illustration generator for drinks
    ├── menu.js       # Tabs, filters, search, favourites, detail dialog
    ├── ui.js         # Loader, sticky header, reveals, mobile nav, parallax
    └── main.js       # Bootstrap: hero art, marquee, signatures, init
```

## 🚀 Getting started

No installation needed.

1. Clone or download the repository
   ```bash
   git clone https://github.com/<your-username>/<your-repo>.git
   cd <your-repo>
   ```
2. Open `index.html` in any modern browser

Or serve it locally:

```bash
# Python
python -m http.server 8000

# Node
npx serve
```

Then visit `http://localhost:8000`.

## 🛠️ Customising the menu

All menu content lives in **`js/data.js`**, so you never need to touch the HTML to update drinks.

Each drink is a single row:

```js
['hot-coffee', 'Cappuccino', 'Equal parts espresso, steamed milk and velvety microfoam.', 4.6, [], 'popular', 'hot', { t:'cup', a:'#c99a6b', f:'#f3e6d2', x:'art', h:1 }]
//  category      name          description                                               price tags  badge     sizes  illustration preset
```

- **Categories** — edit `Ombra.CATEGORIES` (name, tint colour, blurb, food pairings)
- **Dietary tags** — `vg` (vegan), `df` (dairy-free), `cf` (caffeine-free), `ns` (no added sugar)
- **Badges** — `popular` or `new`
- **Photos** — add an optional `img` path to a drink; if it fails to load, the illustration is used automatically
- **Signature drinks** — change the three IDs in `js/main.js`
- **Branding & contact details** — update the hero, story, hours and address in `index.html`

## 🧰 Tech stack

| Layer | Technology |
|---|---|
| Markup | Semantic HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+, IIFE modules) |
| Graphics | Inline SVG, generated at runtime |
| Fonts | Cormorant Garamond & Inter (Google Fonts) |

## 🌐 Deployment

It's a static site, so it deploys anywhere in seconds:

- **GitHub Pages** — *Settings → Pages → Deploy from branch → `main` / root*
- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop the folder or connect the repo

## 📌 Notes

Ombra is a demonstration brand; the café name, menu, prices, address and contact details are sample content. Replace them with real information before using the site commercially.

## 📄 License

Released under the [MIT License](LICENSE). Add a `LICENSE` file to your repository to match.

---

<p align="center">Crafted with care — slow mornings, beautifully poured. ☕</p>
