// Shared catalogue data + pricing helpers. Sourced from the Good Vibes
// Claude Design prototype (10 live lots). Prices are €/kg, excl. VAT.

export const euro = (n) => '€' + Math.round(n).toLocaleString('en-US');

// Real CBD-flower photography (Pexels, free/no-attribution, hotlinked CDN).
// One representative shot per lot — swap for each lot's own batch photo at deploy.
const px = (id, w = 700, h = 560) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

const PHOTO = {
  'harlequin-23': 6248473, 'gorilla-glue-cbd': 30682040, 'lemon-haze': 28862111,
  'amnesia-cbd': 2753946, 'purple-kush': 12300117, 'strawberry-og': 33856589,
  'critical-lamp': 30682036, 'small-buds-mix': 7584671, 'sift-kief-60': 30682038,
  'machine-trim': 4917602,
};

// Wide, atmospheric bud shot for the full-screen hero background.
export const HERO_IMG = px(18856172, 1920, 1280);

export const CATEGORIES = [
  'Indoor', 'Glasshouse-Lamps', 'Glasshouse', 'Greenhouse',
  'Outdoor', 'Kief', 'Small Buds', 'Trim',
];

export const categoryEmoji = {
  Greenhouse: '🌿', Indoor: '💡', Outdoor: '☀️', Glasshouse: '🏡',
  'Glasshouse-Lamps': '🔆', Kief: '✨', 'Small Buds': '🌱', Trim: '✂️',
};

// base = list €/kg. sale = fixed clearance €/kg (overrides the volume price).
const RAW = [
  { slug: 'harlequin-23', name: 'Harlequin №23', tagline: 'Équilibré, greenhouse aux notes d’agrumes', category: 'Greenhouse',
    stock: 'in', stockLabel: 'En stock', base: 420, tierHint: 'dès 10 kg · à partir de 357 €/kg dès 25 kg',
    colour: 'vert profond', smell: 'agrumes & pin', size: 'moyenne-dense', take: 'notre valeur sûre au quotidien',
    desc: 'Fleur de serre séchée lentement et taillée à la main, aux têtes régulières de densité moyenne qui s’effritent proprement.', batch: 'GH-0724' },
  { slug: 'gorilla-glue-cbd', name: 'Gorilla Glue CBD', tagline: 'Indoor top-shelf, dense et résineux', category: 'Indoor',
    stock: 'low', stockLabel: 'Stock faible · 6 kg restants', base: 610, tierHint: 'dès 5 kg · indoor premium',
    colour: 'olive givré', smell: 'pin & diesel', size: 'dense, massive', take: 'le choix des connaisseurs',
    desc: 'Fleur cultivée en indoor, couverte d’une épaisse couche de trichomes. Petite série, photographiée telle quelle.', batch: 'IN-0718' },
  { slug: 'lemon-haze', name: 'Lemon Haze', tagline: 'Outdoor lumineux et zesté', category: 'Outdoor',
    stock: 'in', stockLabel: 'En stock', base: 340, tierHint: 'dès 10 kg · le meilleur rapport au kilo',
    colour: 'vert citron pâle', smell: 'citron vif', size: 'aérée, ouverte', take: 'le meilleur rapport au kilo',
    desc: 'Fleur outdoor cultivée au soleil, au nez d’agrumes lumineux. Excellent rapport en volume pour les pré-roulés.', batch: 'OD-0705' },
  { slug: 'amnesia-cbd', name: 'Amnesia CBD', tagline: 'Lot de déstockage, part vite', category: 'Greenhouse',
    stock: 'sale', stockLabel: 'Promo · 8 derniers kg', base: 330, sale: 260, tierHint: 'jusqu’à épuisement des stocks',
    colour: 'vert doré', smell: 'haze terreux', size: 'moyenne', take: 'à saisir tant qu’il en reste',
    desc: 'Déstockage de fin de lot. Entièrement testé, mêmes documents, les derniers kilos à prix réduit.', batch: 'GH-0699' },
  { slug: 'purple-kush', name: 'Purple Kush', tagline: 'Fleur indoor douce et terreuse', category: 'Indoor',
    stock: 'in', stockLabel: 'En stock', base: 620, tierHint: 'dès 10 kg',
    colour: 'pointes violettes', smell: 'raisin & terre', size: 'dense', take: 'un incontournable',
    desc: 'Fleur indoor aux teintes profondes, accents violets et profil doux et terreux. Régulière d’une commande à l’autre.', batch: 'IN-0721' },
  { slug: 'strawberry-og', name: 'Strawberry OG', tagline: 'Glasshouse fruité, taillé à la main', category: 'Glasshouse',
    stock: 'in', stockLabel: 'En stock', base: 440, tierHint: 'dès 10 kg',
    colour: 'vert aux pistils rouges', smell: 'fraise mûre', size: 'moyenne-dense', take: 'plaît à tout le monde',
    desc: 'Cultivée en glasshouse, au nez fruité et à la taille soignée. Une valeur milieu de gamme fiable et polyvalente.', batch: 'GL-0712' },
  { slug: 'critical-lamp', name: 'Critical Lamp', tagline: 'Sous lampes, dense et givré', category: 'Glasshouse-Lamps',
    stock: 'low', stockLabel: 'Stock faible · 9 kg restants', base: 520, tierHint: 'dès 5 kg',
    colour: 'vert vif', smell: 'skunk sucré', size: 'dense', take: 'look indoor, prix glasshouse',
    desc: 'Fleur de glasshouse finie sous lampes pour une densité façon indoor, à un prix au kilo plus doux.', batch: 'GLL-0716' },
  { slug: 'small-buds-mix', name: 'Small Buds Mix', tagline: 'Petites têtes en vrac, idéales pré-roulés', category: 'Small Buds',
    stock: 'in', stockLabel: 'En stock', base: 215, tierHint: 'dès 25 kg · base en vrac',
    colour: 'vert mélangé', smell: 'herbacé léger', size: 'petites, serrées', take: 'base pré-roulés & vrac',
    desc: 'Petites têtes triées issues de nos différents lots. Idéales pour les pré-roulés et les mélanges en volume.', batch: 'SB-0702' },
  { slug: 'sift-kief-60', name: 'Sift Kief 60µ', tagline: 'Kief tamisé à sec, 60 microns', category: 'Kief',
    stock: 'in', stockLabel: 'En stock', base: 900, tierHint: 'dès 5 kg · pour les fabricants',
    colour: 'or pâle', smell: 'floral concentré', size: 'poudre fine', take: 'pour fabricants & extracteurs',
    desc: 'Kief tamisé à sec à 60 microns. Propre, pâle et régulier, conçu pour les fabricants. COA par lot.', batch: 'KF-0688' },
  { slug: 'machine-trim', name: 'Machine Trim', tagline: 'Trim propre, en gros uniquement', category: 'Trim',
    stock: 'in', stockLabel: 'En stock', base: 110, tierHint: 'dès 25 kg · en gros uniquement',
    colour: 'vert', smell: 'herbeux', size: 'trim en vrac', take: 'matière première d’extraction',
    desc: 'Trim propre et sec pour extraction. Vendu en gros à partir de 50 kg. Documents inclus.', batch: 'TR-0690' },
];

// Per-kg unit price shown on cards = clearance price for sale lots, else the
// 10 kg volume tier (−10%). Everything below is precomputed once.
export const LOTS = RAW.map((l) => {
  const unit = l.sale ?? Math.round(l.base * 0.9);
  const pct = Math.round((1 - unit / l.base) * 100);
  return { ...l, unit, price: euro(unit), wasPrice: euro(l.base), offer: pct > 0 ? `−${pct} %` : null, emoji: categoryEmoji[l.category] || '🌿', img: px(PHOTO[l.slug] || 30682036) };
});

export const getLot = (slug) => LOTS.find((l) => l.slug === slug);
export const catCount = (c) => LOTS.filter((l) => l.category === c).length;

// Volume tiers derived from a lot's list price.
export const tiersFor = (base) => [
  { qty: '1-4 kg', price: euro(base), save: 'tarif de base' },
  { qty: '5-9 kg', price: euro(base * 0.95), save: '−5 %' },
  { qty: '10-24 kg', price: euro(base * 0.9), save: '−10 %' },
  { qty: '25 kg +', price: euro(base * 0.85), save: '−15 %' },
];
export const activeTier = (qty) => (qty >= 25 ? 3 : qty >= 10 ? 2 : qty >= 5 ? 1 : 0);
