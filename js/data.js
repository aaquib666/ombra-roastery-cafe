/* ==========================================================================
   Ombra — menu data
   Each drink:  c = category id, n = name, d = description, p = base price (USD)
                tg = dietary tags, b = badge, sz = size set, v = illustration preset
                img = (optional) path to a photograph; falls back to the illustration
   Illustration preset (v):  t = vessel, a/b = liquid colours, f = foam / topping colour,
                x = extras, k = scale, h = hot (steam), s = straw colour, sp = hard layer split
   ========================================================================== */
window.Ombra = window.Ombra || {};

Ombra.TAGS = {
  vg: { short: 'VG', label: 'Vegan' },
  df: { short: 'DF', label: 'Dairy-free' },
  cf: { short: 'CF', label: 'Caffeine-free' },
  ns: { short: 'NS', label: 'No added sugar' }
};

Ombra.CATEGORIES = [
  { id: 'hot-coffee',  name: 'Hot Coffee',        temp: 'Hot',     tint: '#ecd9c0', blurb: 'Our house blend, roasted in small batches every week — rich, chocolatey and balanced.', pair: 'Butter croissant · Almond financier' },
  { id: 'iced-coffee', name: 'Iced Coffee',       temp: 'Iced',    tint: '#e2d6c6', blurb: 'Slow-steeped for 18 hours and poured over crystal-clear ice.', pair: 'Brown-butter cookie · Banana bread' },
  { id: 'tea',         name: 'Tea',               temp: 'Hot',     tint: '#e3e2c8', blurb: 'Loose-leaf teas from small estates, steeped to the minute.', pair: 'Scone & jam · Lemon madeleine' },
  { id: 'hot-chocolate', name: 'Hot Chocolate',   temp: 'Hot',     tint: '#e8d2c2', blurb: 'Melted couverture chocolate, never powder.', pair: 'Pain au chocolat · Shortbread' },
  { id: 'shakes',      name: 'Shakes & Smoothies', temp: 'Blended', tint: '#f0dccf', blurb: 'Thick, cold and made to order with real fruit and ice cream.', pair: 'Granola bowl · Avocado toast' },
  { id: 'juices',      name: 'Fresh Juices',      temp: 'Chilled', tint: '#f3e3c3', blurb: 'Cold-pressed each morning. Nothing added, nothing taken away.', pair: 'Acai bowl · Greek yoghurt & honey' },
  { id: 'refreshments', name: 'Cold Refreshments', temp: 'Chilled', tint: '#dfe6d4', blurb: 'Lemonades, iced teas and alcohol-free sparklers for long afternoons.', pair: 'Club sandwich · Olive focaccia' },
  { id: 'signature',   name: 'Signature Beverages', temp: 'Signature', tint: '#ead6c4', blurb: 'The drinks only Ombra makes — developed over months by our head barista.', pair: 'Ask us — each one has a perfect partner' }
];

(function () {
  const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const raw = [
    /* ---------------- Hot coffee ---------------- */
    ['hot-coffee', 'Espresso', 'A syrupy double-pull with dark cocoa, orange peel and a lingering caramel finish.', 3.2, ['vg','df','ns'], 'popular', 'shot', { t:'cup', a:'#2a160e', f:'#b97a45', k:.82, h:1 }],
    ['hot-coffee', 'Americano', 'Two shots lengthened with hot water — clean, smooth and quietly sweet.', 3.8, ['vg','df','ns'], '', 'hot', { t:'cup', a:'#3a2013', f:'#7a4a2a', h:1 }],
    ['hot-coffee', 'Cappuccino', 'Equal parts espresso, steamed milk and velvety microfoam, dusted with cocoa.', 4.6, [], 'popular', 'hot', { t:'cup', a:'#c99a6b', f:'#f3e6d2', x:'art', h:1 }],
    ['hot-coffee', 'Flat White', 'A double ristretto beneath silky, thin microfoam. Strong, creamy and precise.', 4.7, [], '', 'hot', { t:'cup', a:'#bf8f5d', f:'#ecd9bd', x:'art', h:1 }],
    ['hot-coffee', 'Caffè Latte', 'Espresso softened with generous steamed milk and finished with latte art.', 4.8, [], '', 'hot', { t:'cup', a:'#d4aa7c', f:'#f6ead7', x:'art', h:1 }],
    ['hot-coffee', 'Cortado', 'Equal parts espresso and warm milk, served short to keep the coffee in front.', 4.2, [], '', 'shot', { t:'cup', a:'#b5835a', f:'#ead5b7', k:.88, h:1 }],
    ['hot-coffee', 'Macchiato', 'A single espresso “stained” with a spoonful of dense, sweet milk foam.', 3.6, [], '', 'shot', { t:'cup', a:'#2f1a10', f:'#f1e2cc', x:'dot', k:.82, h:1 }],
    ['hot-coffee', 'Mocha', 'Espresso, Valrhona chocolate and steamed milk, finished with a cocoa dusting.', 5.2, [], '', 'hot', { t:'cup', a:'#5a3320', f:'#f4ead8', x:'cocoa', h:1 }],

    /* ---------------- Iced coffee ---------------- */
    ['iced-coffee', 'Iced Americano', 'Double espresso over spring water and ice. Crisp, bright and refreshing.', 4.4, ['vg','df','ns'], '', 'cold', { t:'glass', a:'#4a2a1a', b:'#2a170e', x:['ice'], s:'#d9c7ae' }],
    ['iced-coffee', 'Iced Latte', 'Chilled whole milk poured over a double shot, so the espresso blooms through.', 5.2, [], 'popular', 'cold', { t:'glass', a:'#f1e1c8', b:'#5b3a26', x:['ice'], s:'#d9c7ae' }],
    ['iced-coffee', 'Iced Mocha', 'Dark chocolate, espresso and milk over ice, crowned with whipped cream.', 5.8, [], '', 'cold', { t:'glass', a:'#e6cfb2', b:'#4b2a1c', x:['ice','cream'], s:'#d9c7ae' }],
    ['iced-coffee', 'Cold Brew', 'Steeped for 18 hours. Naturally sweet, low in acidity, remarkably smooth.', 5.0, ['vg','df','ns'], 'popular', 'cold', { t:'glass', a:'#34190f', b:'#1e100a', x:['ice'], s:'#d9c7ae' }],
    ['iced-coffee', 'Nitro Cold Brew', 'Nitrogen-infused for a cascading, stout-like pour with a creamy head.', 5.8, ['vg','df','ns'], 'new', 'cold', { t:'glass', a:'#f0dfc2', b:'#20110a', sp:.16 }],
    ['iced-coffee', 'Coffee Frappé', 'Blended espresso, vanilla and ice — frothy, indulgent and gloriously cold.', 6.2, [], '', 'cold', { t:'glass', a:'#d9bd9a', b:'#b58a62', x:['cream'], s:'#d9c7ae' }],
    ['iced-coffee', 'Espresso Tonic', 'A bright, bittersweet fizz: espresso poured over Indian tonic and orange.', 5.6, ['vg','df'], '', 'cold', { t:'glass', a:'#f1c47a', b:'#2c170e', x:['ice','orange'], s:'#d9c7ae' }],

    /* ---------------- Tea ---------------- */
    ['tea', 'English Breakfast', 'A robust Assam and Ceylon blend. Malty, full-bodied, wonderful with milk.', 3.8, ['vg','df','ns'], '', 'hot', { t:'cup', a:'#8a4b22', h:1 }],
    ['tea', 'Earl Grey Imperial', 'Black tea scented with Calabrian bergamot and cornflower petals.', 3.8, ['vg','df','ns'], '', 'hot', { t:'cup', a:'#a1672f', h:1 }],
    ['tea', 'Sencha Green', 'Fresh-steamed Japanese green tea: grassy, savoury and softly sweet.', 4.0, ['vg','df','ns'], '', 'hot', { t:'cup', a:'#b8c46a', h:1 }],
    ['tea', 'Ceremonial Matcha Latte', 'Stone-ground Uji matcha whisked to order with oat milk.', 5.6, ['vg','df'], 'popular', 'hot', { t:'cup', a:'#86a14f', f:'#a9c273', x:'art', h:1 }],
    ['tea', 'Masala Chai', 'Slow-simmered with cardamom, ginger, cinnamon and black pepper in whole milk.', 4.9, [], 'popular', 'hot', { t:'cup', a:'#b07a45', f:'#e0c5a0', h:1 }],
    ['tea', 'Chamomile & Honey', 'Whole Egyptian flowers with a spoonful of wildflower honey. Calming and golden.', 3.9, ['df','cf'], '', 'hot', { t:'cup', a:'#f0cf72', h:1 }],
    ['tea', 'Peppermint Leaf', 'Whole-leaf peppermint, cool and clean. A gentle digestif.', 3.8, ['vg','df','cf','ns'], '', 'hot', { t:'cup', a:'#bcd68c', x:'mint', h:1 }],
    ['tea', 'Jasmine Pearl', 'Hand-rolled green tea pearls that unfurl into a fragrant, floral cup.', 4.2, ['vg','df','ns'], '', 'hot', { t:'cup', a:'#e3d27e', h:1 }],

    /* ---------------- Hot chocolate ---------------- */
    ['hot-chocolate', 'Classic Hot Chocolate', 'Melted 55% milk chocolate and steamed milk, topped with softly whipped cream.', 5.0, [], 'popular', 'hot', { t:'mug', m:'#b5593a', a:'#5b3322', x:'cream', h:1 }],
    ['hot-chocolate', 'Dark 70% Hot Chocolate', 'Intense, bittersweet and not too sweet — made with oat milk.', 5.4, ['vg','df'], '', 'hot', { t:'mug', m:'#2f3a35', a:'#2f1a12', h:1 }],
    ['hot-chocolate', 'White Chocolate', 'Madagascan vanilla and Belgian white chocolate, finished with toasted marshmallows.', 5.2, [], '', 'hot', { t:'mug', m:'#6f8566', a:'#f1e3c8', x:'marsh', h:1 }],
    ['hot-chocolate', 'Salted Caramel', 'Dark chocolate and house-made salted caramel, whipped cream and sea salt flakes.', 5.6, [], '', 'hot', { t:'mug', m:'#3b4a5a', a:'#b9783b', x:'cream', h:1 }],
    ['hot-chocolate', 'Hazelnut Praline', 'Roasted Piedmont hazelnut paste whisked into milk chocolate.', 5.8, [], 'new', 'hot', { t:'mug', m:'#d19a52', a:'#7a4a2c', x:'cream', h:1 }],
    ['hot-chocolate', 'Spiced Aztec', 'Dark chocolate with cinnamon, a breath of chilli and a hint of orange zest.', 5.6, [], '', 'hot', { t:'mug', m:'#7a2f3a', a:'#6b2e1b', x:'marsh', h:1 }],

    /* ---------------- Shakes & smoothies ---------------- */
    ['shakes', 'Chocolate Shake', 'Dense dark chocolate ice cream, whole milk and a cloud of whipped cream.', 6.8, [], 'popular', 'cold', { t:'glass', a:'#6b3b26', b:'#4a261a', x:['cream','cherry'], s:'#e9d8c4' }],
    ['shakes', 'Vanilla Bean Shake', 'Slow-churned vanilla bean ice cream, flecked with real Tahitian seeds.', 6.5, [], '', 'cold', { t:'glass', a:'#f7ebd0', b:'#efd9a8', x:['cream','cherry'], s:'#e9d8c4' }],
    ['shakes', 'Strawberry Shake', 'Sun-ripened strawberries blended with vanilla ice cream and cold milk.', 6.6, [], '', 'cold', { t:'glass', a:'#f7b4c0', b:'#ee8da1', x:['cream','cherry'], s:'#e9d8c4' }],
    ['shakes', 'Mango Lassi Smoothie', 'Alphonso mango, yoghurt and a pinch of cardamom — sunny and tangy.', 6.4, [], '', 'cold', { t:'glass', a:'#f9bf45', b:'#f09a1a', s:'#e9d8c4' }],
    ['shakes', 'Banana Oat Smoothie', 'Banana, oat milk, dates and cinnamon. Naturally creamy and filling.', 6.2, ['vg','df','cf'], '', 'cold', { t:'glass', a:'#f3e0a0', b:'#e9cb74', s:'#e9d8c4' }],
    ['shakes', 'Green Glow Smoothie', 'Spinach, apple, cucumber, ginger and lime. Vivid, zesty and clean.', 6.8, ['vg','df','cf','ns'], '', 'cold', { t:'glass', a:'#9ccb68', b:'#6aa23f', x:['lime'], s:'#e9d8c4' }],
    ['shakes', 'Berry Blast Smoothie', 'Blueberry, raspberry and blackberry with oat milk and a little maple.', 6.6, ['vg','df','cf'], '', 'cold', { t:'glass', a:'#a5406f', b:'#7a2552', x:['berry'], s:'#e9d8c4' }],
    ['shakes', 'Pistachio Rose Shake', 'Sicilian pistachio ice cream, rosewater and crushed nuts. A showstopper.', 7.2, [], 'new', 'cold', { t:'glass', a:'#c4d98f', b:'#e9a3b8', x:['cream'], s:'#e9d8c4' }],

    /* ---------------- Fresh juices ---------------- */
    ['juices', 'Fresh Orange', 'Valencia oranges pressed to order. Sweet, sharp and sunshine-bright.', 5.2, ['vg','df','cf','ns'], 'popular', 'cold', { t:'tumbler', a:'#f9ad2b', b:'#f08a00', x:['orange'], s:'#f1e3c3' }],
    ['juices', 'Watermelon Cooler', 'Just watermelon — pressed, strained and served over crushed ice.', 5.0, ['vg','df','cf','ns'], 'seasonal', 'cold', { t:'tumbler', a:'#f2606f', b:'#e53a52', x:['watermelon','ice'], s:'#f1e3c3' }],
    ['juices', 'Golden Pineapple', 'Tropical, tart and honey-sweet. Pressed from whole Queen pineapples.', 5.2, ['vg','df','cf','ns'], '', 'cold', { t:'tumbler', a:'#f7dd5a', b:'#f1c92a', x:['pineapple'], s:'#f1e3c3' }],
    ['juices', 'Mixed Fruit Medley', 'Apple, pear, orange and strawberry — a cheerful, balanced blend.', 5.6, ['vg','df','cf','ns'], '', 'cold', { t:'tumbler', a:'#f58b5e', b:'#d94f70', x:['berry'], s:'#f1e3c3' }],
    ['juices', 'Carrot Ginger Zing', 'Sweet carrot and a kick of fresh ginger with a squeeze of lemon.', 5.4, ['vg','df','cf','ns'], '', 'cold', { t:'tumbler', a:'#f59a3a', b:'#e0701a', x:['lemon'], s:'#f1e3c3' }],
    ['juices', 'Pomegranate Ruby', 'Hand-juiced pomegranate, jewel-red and wonderfully tart.', 6.0, ['vg','df','cf','ns'], 'seasonal', 'cold', { t:'tumbler', a:'#b3203f', b:'#8c1230', x:['berry'], s:'#f1e3c3' }],

    /* ---------------- Cold refreshments ---------------- */
    ['refreshments', 'Classic Lemonade', 'Hand-squeezed lemons, cane syrup and spring water over plenty of ice.', 4.4, ['vg','df','cf'], 'popular', 'cold', { t:'tumbler', a:'#fbe98a', b:'#f3d25a', x:['ice','lemon'], s:'#e8ecd6' }],
    ['refreshments', 'Mint Lemonade', 'Our classic lemonade muddled with garden mint for a cool, herbal lift.', 4.6, ['vg','df','cf'], '', 'cold', { t:'tumbler', a:'#e8eb9a', b:'#d6dd72', x:['ice','mint'], s:'#e8ecd6' }],
    ['refreshments', 'Peach Iced Tea', 'Black tea steeped with ripe white peach and a touch of honey-free syrup.', 4.4, ['vg','df'], '', 'cold', { t:'tumbler', a:'#f4b068', b:'#d77a2f', x:['ice','peach'], s:'#e8ecd6' }],
    ['refreshments', 'Virgin Mojito', 'Fresh mint, lime, cane sugar and sparkling water. Alcohol-free and electric.', 5.8, ['vg','df','cf'], 'popular', 'cold', { t:'tumbler', a:'#dcefb8', b:'#bfe08a', x:['ice','mint','lime'], s:'#e8ecd6' }],
    ['refreshments', 'Berry Spritz', 'Raspberry shrub, blood orange and soda — a ruby-red alcohol-free aperitivo.', 6.2, ['vg','df','cf'], '', 'cold', { t:'tumbler', a:'#f27a9b', b:'#c6366a', x:['ice','berry'], s:'#e8ecd6' }],
    ['refreshments', 'Elderflower Sparkler', 'Elderflower cordial, cucumber and lemon topped with sparkling water.', 5.4, ['vg','df','cf'], '', 'cold', { t:'tumbler', a:'#f3f0b8', b:'#e4e19a', x:['ice','mint','bubbles'], s:'#e8ecd6' }],
    ['refreshments', 'Ginger Fizz', 'Fiery house-made ginger beer with lime and a little brown sugar.', 5.0, ['vg','df','cf'], '', 'cold', { t:'tumbler', a:'#f2c46b', b:'#e0a63c', x:['ice','lime','bubbles'], s:'#e8ecd6' }],

    /* ---------------- Signature ---------------- */
    ['signature', 'Ombra Ember', 'Our house latte: smoked cinnamon, burnt honey and a ribbon of orange oil.', 6.8, [], 'signature', 'hot', { t:'cup', a:'#bf7a3a', f:'#f1dfc2', x:'art', h:1 }],
    ['signature', 'Golden Hour', 'Turmeric, saffron and vanilla in steamed oat milk, finished with black pepper.', 6.4, ['vg','df','cf'], 'signature', 'hot', { t:'cup', a:'#e9a92b', f:'#f6e2a8', x:'art', h:1 }],
    ['signature', 'Lavender Cloud', 'Iced oat latte with lavender syrup, topped with a cold vanilla cream cloud.', 6.9, [], 'signature', 'cold', { t:'glass', a:'#fbf6ec', b:'#b79adb', sp:.3, x:['ice'], s:'#d8cce8' }],
    ['signature', 'Rose Pistachio Latte', 'Rosewater, roasted pistachio and espresso, with a scatter of crushed petals.', 6.9, [], 'new', 'hot', { t:'cup', a:'#e3a9b5', f:'#f9e8e8', x:'art', h:1 }],
    ['signature', 'Midnight Orange', 'Espresso over sparkling blood orange and ice. Dark, bitter and sparkling.', 6.4, ['vg','df'], 'signature', 'cold', { t:'glass', a:'#f4a13a', b:'#1d0f0a', x:['ice','orange'], s:'#d9c7ae' }],
    ['signature', 'Black Sesame Latte', 'Toasted black sesame paste and Japanese brown sugar in oat milk.', 6.6, ['vg','df'], '', 'hot', { t:'cup', a:'#6d6a67', f:'#cfcac4', x:'art', h:1 }],
    ['signature', 'Coconut Cloud Cold Brew', 'Cold brew under a slow-cascading coconut cream, lightly salted.', 6.8, ['vg','df'], '', 'cold', { t:'glass', a:'#fbf4e6', b:'#2a170d', sp:.26, x:['ice'], s:'#d9c7ae' }]
  ];

  Ombra.ITEMS = raw.map(r => ({
    id: slug(r[1]), c: r[0], n: r[1], d: r[2], p: r[3], tg: r[4], b: r[5], sz: r[6], v: r[7]
  }));

  Ombra.SIZES = {
    shot: [['Single', '1 shot', 0], ['Double', '2 shots', 1.0]],
    hot:  [['Small', '8 oz', 0], ['Regular', '12 oz', 0.6], ['Large', '16 oz', 1.2]],
    cold: [['Small', '12 oz', 0], ['Regular', '16 oz', 0.6], ['Large', '20 oz', 1.2]]
  };
})();
