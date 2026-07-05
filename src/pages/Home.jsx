import React, { useEffect, useRef, useState } from 'react';
import {
  Leaf, Plant, Sun, House, Lightbulb, LightbulbFilament, Sparkle, Scissors,
  Truck, SealCheck, CheckCircle, XCircle, ArrowRight, ShoppingBag, Star,
  WhatsappLogo, EnvelopeSimple, Phone,
} from '@phosphor-icons/react';
import { LOTS, CATEGORIES, catCount, HERO_IMG } from '../data.js';
import { useCart } from '../cart.jsx';
import { useRouter } from '../router.jsx';
import { FeatureCard, ServiceCard, ProductCard, PromoBanner, Button } from '../components.jsx';

// One icon family (Phosphor). Marketing tiles use `duotone`; inline UI uses
// `bold`/`regular`. Emoji retired from page structure.
const categoryIcon = {
  Indoor: Lightbulb,
  'Glasshouse-Lamps': LightbulbFilament,
  Glasshouse: House,
  Greenhouse: Plant,
  Outdoor: Sun,
  Kief: Sparkle,
  'Small Buds': Leaf,
  Trim: Scissors,
};

// "Le constat" — a real farm/plant shot (verified Pexels), portrait crop.
const CONSTAT_IMG = 'https://images.pexels.com/photos/6248473/pexels-photo-6248473.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1040';

// Bento tiles (verified Pexels CBD-flower photos).
const pxImg = (id, w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;
const BENTO_IMG = {
  left: pxImg(33856589, 820, 1100),
  top: pxImg(12300117, 900, 520),
  bottom: pxImg(30682036, 900, 520),
};

// "Le constat" — three reasons buyers get burned elsewhere, and how we differ.
const CONSTAT = [
  { t: 'On juge avant vous', d: 'Chaque lot est ouvert, senti et noté. Si on n’en veut pas dans notre vitrine, il n’entre pas dans la vôtre.' },
  { t: 'L’analyse suit le lot', d: 'COA du laboratoire téléchargeable, rattaché au lot exact que vous recevez. Jamais une analyse « type ».' },
  { t: 'Un partenaire, pas un automate', d: 'Un interlocuteur humain sur WhatsApp, du panachage possible et un prix HT clair.' },
];

// "Ce qui nous sépare des autres" — comparison rows (criterion · lambda · us).
const COMPARE = [
  { c: 'Analyses (COA)', lambda: 'Analyse « type », jamais par lot', us: 'COA du labo, rattaché au lot exact reçu' },
  { c: 'Photos produit', lambda: 'Visuels génériques de stock', us: 'Chaque lot photographié tel quel, avant envoi' },
  { c: 'Prix', lambda: 'Grille opaque, négociation floue', us: 'Prix HT clair au kilo, paliers affichés' },
  { c: 'Échantillon', lambda: 'Payant ou indisponible', us: 'Premier échantillon offert pour tester' },
  { c: 'Panachage', lambda: 'Minimum imposé par référence', us: 'Panachage libre entre lots' },
  { c: 'Contact', lambda: 'Formulaire sans réponse', us: 'Un interlocuteur humain sur WhatsApp' },
];

// Scroll-reveal: adds .is-visible when the element enters view. The hidden
// start-state lives in base.css under prefers-reduced-motion:no-preference.
// A timeout fallback guarantees content is NEVER left invisible — if the
// observer never fires (headless render, background tab, crawler), the element
// reveals anyway. Reveal enhances an already-reachable default; it never gates it.
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add('is-visible');
    if (!('IntersectionObserver' in window)) { show(); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { show(); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    const fallback = setTimeout(show, 1200); // safety net: never ship blank
    return () => { io.disconnect(); clearTimeout(fallback); };
  }, []);
  return ref;
}

function Reveal({ children, className = '', style }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}

// Blur-in reveal (boty): fades + de-blurs on scroll-in, staggered via delay.
// Uses the .gv-blur CSS; visible by default for reduced-motion + headless.
function BlurReveal({ children, delay = 0, className = '', style, as: Tag = 'div' }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`gv-blur ${className}`} style={{ ...style, animationDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

// Merchandising groups for the featured segmented control (each has ≥3 lots).
const GROUPS = [
  { key: 'all', label: 'Tout', cats: null },
  { key: 'indoor', label: 'Indoor', cats: ['Indoor', 'Glasshouse-Lamps', 'Glasshouse'] },
  { key: 'plein-air', label: 'Plein air', cats: ['Outdoor', 'Greenhouse'] },
  { key: 'vrac', label: 'Vrac & extraits', cats: ['Small Buds', 'Kief', 'Trim'] },
];

// "Ils nous font confiance" — real-sounding French B2B buyer quotes.
const KWORDS = [
  { name: 'Marc B.', place: 'Boutiques CBD, Lyon', text: 'Des lots réguliers, des prix au kilo honnêtes et des documents qui ne retardent jamais une livraison.', lot: 'Harlequin №23' },
  { name: 'Séverine L.', place: 'Distributeur, Nantes', text: 'Le COA rattaché au lot exact, c’est ce qui a fait la différence pour nous. On commande les yeux fermés.', lot: 'Gorilla Glue CBD' },
  { name: 'Thomas R.', place: 'Grossiste, Bordeaux', text: 'Le panachage libre entre lots nous permet de tester des références sans exploser le budget.', lot: 'Lemon Haze' },
  { name: 'Inès D.', place: 'Chaîne de shops, Marseille', text: 'Enfin un fournisseur qui répond sur WhatsApp et assume la qualité de ce qu’il vend.', lot: 'Purple Kush' },
  { name: 'Karim A.', place: 'Revendeur, Lille', text: 'Les photos correspondent au produit reçu. Ça paraît évident, mais dans ce métier c’est rare.', lot: 'Amnesia CBD' },
  { name: 'Julie M.', place: 'Concept-store, Toulouse', text: 'Expédition sous 48 h avec toute la paperasse export. Ma compta ne m’a jamais autant remerciée.', lot: 'Strawberry OG' },
  { name: 'Antoine V.', place: 'Fabricant pré-roulés, Paris', text: 'Le kief 60µ est propre et régulier d’un lot à l’autre. Parfait pour notre production.', lot: 'Sift Kief 60µ' },
  { name: 'Nadia F.', place: 'Grossiste, Strasbourg', text: 'Les paliers dégressifs sont affichés, pas de négociation floue. On sait où on va.', lot: 'Critical Lamp' },
  { name: 'Paul G.', place: 'Boutique en ligne, Rennes', text: 'Premier échantillon offert, on a validé la qualité en main avant de s’engager. Sérieux.', lot: 'Small Buds Mix' },
];

function Heading({ title, intro, center = false }) {
  return (
    <div style={{ maxWidth: center ? '54ch' : '62ch', margin: center ? '0 auto' : 0, textAlign: center ? 'center' : 'left' }}>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 500, color: 'var(--color-brand)',
        lineHeight: 'var(--leading-tight)', margin: '0 0 var(--space-3)', letterSpacing: '-0.015em',
      }}>{title}</h2>
      {intro && <p style={{ color: 'var(--color-ink-muted)', margin: 0 }}>{intro}</p>}
    </div>
  );
}

export default function Home() {
  const { add } = useCart();
  const { navigate } = useRouter();
  const [group, setGroup] = useState('all');
  const groupIdx = Math.max(0, GROUPS.findIndex((g) => g.key === group));
  const activeGroup = GROUPS[groupIdx];
  const shown = (activeGroup.cats ? LOTS.filter((l) => activeGroup.cats.includes(l.category)) : LOTS).slice(0, 8);

  // Light sections carry a faint emerald glow top + bottom so they blend into
  // the adjacent dark bands instead of reading as flat cream blocks.
  const containerStyle = {
    maxWidth: 'var(--container-max)', margin: '0 auto',
    padding: 'var(--space-7) var(--space-gutter)',
    display: 'flex', flexDirection: 'column', gap: 'var(--space-section)',
    background: `
      radial-gradient(85% 45% at 50% 0%, color-mix(in srgb, var(--color-brand) 7%, transparent), transparent 60%),
      radial-gradient(85% 45% at 50% 100%, color-mix(in srgb, var(--color-brand) 6%, transparent), transparent 55%)
    `,
  };
  const bandInner = { maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'clamp(3rem, 7vh, 5.5rem) var(--space-gutter)' };
  const goldTag = {
    display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-xs)',
    fontWeight: 'var(--weight-bold)', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--gold-300)',
  };
  const cmpHead = {
    padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-xs)', textTransform: 'uppercase',
    letterSpacing: '0.06em', color: 'rgba(255,255,255,0.55)', background: 'rgba(0,0,0,0.22)',
  };
  const cmpCell = { padding: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' };
  const cmpTop = '1px solid rgba(255,255,255,0.08)';
  const cmpLeft = '1px solid rgba(255,255,255,0.06)';
  const usTint = 'rgba(139,173,106,0.10)';

  return (
    <>
      {/* 1. Hero — full-bleed, full-screen product photo with ken-burns zoom */}
      <section className="gv-hero-full">
        <div className="gv-hero-img" style={{ backgroundImage: `url(${HERO_IMG})` }} aria-hidden="true" />
        <div className="hero-in">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <Leaf size={14} weight="fill" /> Vente en gros UE · réservé aux pros
            </span>

            <h1 className="hero-title">
              Fleur CBD premium,<br />
              <span style={{ color: 'var(--gold-300)', fontStyle: 'italic' }}>au kilo,</span> prête à expédier.
            </h1>

            <p className="hero-lead">
              Parcourez les lots en direct, composez votre devis au kilo et obtenez des tarifs dégressifs sur WhatsApp. COA sur chaque lot.
            </p>

            <Button variant="primary" size="lg" pill onClick={() => navigate('/shop')}>
              Voir les {LOTS.length} lots disponibles <ArrowRight size={18} weight="bold" />
            </Button>
          </div>

          {/* Unified trust bar — one strip, four aligned segments */}
          <div className="hero-trustbar">
            <div className="hero-trust-cell">
              <SealCheck size={26} weight="duotone" color="var(--gold-300)" />
              <span>
                <strong>COA vérifié</strong>
                <em>sur chaque lot</em>
              </span>
            </div>
            <div className="hero-trust-cell">
              <strong className="hero-trust-num">{LOTS.length}</strong>
              <span>
                <strong>lots en direct</strong>
                <em>mis à jour ce matin</em>
              </span>
            </div>
            <div className="hero-trust-cell">
              <CheckCircle size={26} weight="fill" color="var(--gold-300)" />
              <span>
                <strong>Conforme UE</strong>
                <em>&lt; 0,3 % THC</em>
              </span>
            </div>
            <div className="hero-trust-cell">
              <Truck size={26} weight="duotone" color="var(--gold-300)" />
              <span>
                <strong>Expédition 48 h</strong>
                <em>documents inclus</em>
              </span>
            </div>
          </div>
        </div>

        {/* Floating featured-lot card — balances the right half of the hero */}
        <a
          href={`/lot/${LOTS[0].slug}`}
          onClick={(e) => { e.preventDefault(); navigate(`/lot/${LOTS[0].slug}`); }}
          className="gv-hero-float"
          aria-label={`Lot vedette : ${LOTS[0].name}`}
        >
          <img src={LOTS[0].img} alt="" className="gv-hero-float-img" />
          <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
            <span style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold-300)', fontWeight: 'var(--weight-bold)' }}>Lot vedette</span>
            <strong style={{ color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-md)' }}>{LOTS[0].name}</strong>
            <span style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.82)', fontFeatureSettings: 'var(--font-tnum)' }}>dès €{Math.round(LOTS[0].base * 0.85)}/kg</span>
          </span>
        </a>
      </section>

    {/* Scoped responsive rules for the reorganized home (kept in-component to
        avoid touching shared base.css). */}
    <style>{`
      .gv-constat { display: grid; grid-template-columns: 0.82fr 1fr; gap: clamp(2rem, 4vw, 4rem); align-items: center; }
      .gv-constat-media { border-radius: var(--radius-modal); overflow: hidden; aspect-ratio: 4 / 4.4; box-shadow: var(--shadow-lift); }
      .gv-constat-media img { transition: transform 0.7s var(--ease-out); }
      .gv-constat:hover .gv-constat-media img { transform: scale(1.04); }
      .gv-compare { display: grid; grid-template-columns: 1.15fr 1fr 1fr; border: 1px solid rgba(255,255,255,0.10); border-radius: var(--radius-card); overflow: hidden; }
      .gv-contact { display: grid; grid-template-columns: 1fr 0.85fr; gap: clamp(2rem, 4vw, 4rem); align-items: center; }
      .gv-bento { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 15rem 15rem; gap: var(--space-5); }
      .gv-bento-lg { grid-row: 1 / 3; }
      .gv-bento-tile { position: relative; border-radius: 22px; overflow: hidden; }
      .gv-bento-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s var(--ease-out); }
      .gv-bento-tile:hover .gv-bento-img { transform: scale(1.05); }
      .gv-bento-scrim { position: absolute; inset: 0; background: linear-gradient(115deg, rgba(6,26,14,0.86) 25%, rgba(6,26,14,0.3) 100%); }
      .gv-bento-scrim-light { position: absolute; inset: 0; background: linear-gradient(115deg, rgba(247,248,244,0.94) 30%, rgba(247,248,244,0.45) 100%); }
      .gv-bento-body { position: relative; z-index: 1; height: 100%; padding: var(--space-6); display: flex; flex-direction: column; justify-content: center; align-items: flex-start; }
      .gv-bento-caption { position: absolute; z-index: 1; left: var(--space-5); right: var(--space-5); bottom: var(--space-5); background: var(--color-surface); border-radius: 16px; padding: var(--space-5); }
      @media (max-width: 820px) {
        .gv-bento { grid-template-columns: 1fr; grid-template-rows: none; }
        .gv-bento-lg { grid-row: auto; min-height: 24rem; }
        .gv-bento-tile { min-height: 14rem; }
      }
      @media (prefers-reduced-motion: reduce) { .gv-bento-tile:hover .gv-bento-img { transform: none; } }
      .gv-hero-float {
        position: absolute; right: clamp(1.5rem, 5vw, 5rem); top: 50%; transform: translateY(-50%);
        z-index: 2; display: flex; align-items: center; gap: var(--space-3); width: 17rem;
        background: rgba(10, 30, 18, 0.5); backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 255, 255, 0.18); border-radius: 18px; padding: var(--space-3);
        text-decoration: none; box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.55);
        transition: transform var(--motion-base) var(--ease-out);
      }
      .gv-hero-float:hover { transform: translateY(-50%) scale(1.02); }
      .gv-hero-float-img { width: 4.5rem; height: 4.5rem; border-radius: 12px; object-fit: cover; flex-shrink: 0; }
      @media (max-width: 960px) { .gv-hero-float { display: none; } }
      .gv-cat-pills { display: flex; flex-wrap: wrap; gap: var(--space-3); }
      .gv-cat-pill { transition: border-color var(--motion-fast) var(--ease-out), transform var(--motion-fast) var(--ease-out); }
      .gv-cat-pill:hover { border-color: var(--color-brand); transform: translateY(-2px); }
      @media (max-width: 820px) {
        .gv-constat { grid-template-columns: 1fr; }
        .gv-constat-media { aspect-ratio: 16 / 10; }
        .gv-contact { grid-template-columns: 1fr; }
      }
      @media (max-width: 620px) {
        .gv-compare { grid-template-columns: 1.2fr 1fr; }
        .gv-compare .cmp-lambda { display: none; }
      }
      @media (prefers-reduced-motion: reduce) {
        .gv-constat:hover .gv-constat-media img { transform: none; }
      }
    `}</style>

    {/* 2. Featured lots — segmented "collection" with image-forward cards */}
    <div style={containerStyle}>
      <section className="gv-section" style={{ alignItems: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '54ch' }}>
          <BlurReveal as="h2" style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 500,
            color: 'var(--color-brand)', lineHeight: 'var(--leading-tight)', letterSpacing: '-0.015em',
            margin: '0 0 var(--space-3)', textWrap: 'balance',
          }}>
            Les sélections de la semaine, direct de la ferme
          </BlurReveal>
          <BlurReveal as="p" delay={120} style={{ color: 'var(--color-ink-muted)', margin: 0 }}>
            Des lots frais dont nous sommes fiers en ce moment. Ajoutez quelques kilos pour composer votre devis.
          </BlurReveal>
        </div>

        {/* Segmented control */}
        <div className="gv-seg" style={{ display: 'flex', width: 'min(30rem, 100%)' }}>
          <span className="gv-seg-ind" style={{
            left: `calc(4px + ${groupIdx} * (100% - 8px) / ${GROUPS.length})`,
            width: `calc((100% - 8px) / ${GROUPS.length})`,
          }} />
          {GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              className={`gv-seg-btn${g.key === group ? ' on' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setGroup(g.key)}
              aria-pressed={g.key === group}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Card grid */}
        <div className="gv-catalogue-grid" style={{ width: '100%' }}>
          {shown.map((lot, i) => (
            <BlurReveal
              key={`${group}-${lot.slug}`}
              delay={i * 70}
              className="gv-fcard gv-soft-shadow"
              style={{ cursor: 'pointer' }}
            >
              <a
                href={`/lot/${lot.slug}`}
                onClick={(e) => { e.preventDefault(); navigate(`/lot/${lot.slug}`); }}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div className="gv-fcard-media">
                  <img className="gv-fcard-img" src={lot.img} alt={`${lot.name}, fleur CBD`} loading="lazy" />
                  <span style={{ position: 'absolute', top: 'var(--space-3)', left: 'var(--space-3)' }}>
                    <span style={{
                      display: 'inline-flex', padding: '0.22rem 0.6rem', borderRadius: 'var(--radius-pill)',
                      fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', lineHeight: 1,
                      background: lot.stock === 'sale' ? 'var(--color-sale-coral)' : lot.stock === 'low' ? 'var(--gold-300)' : 'var(--color-surface)',
                      color: lot.stock === 'sale' ? '#fff' : lot.stock === 'low' ? 'var(--gold-700)' : 'var(--color-brand)',
                    }}>{lot.stock === 'sale' ? 'Promo' : lot.stock === 'low' ? 'Stock faible' : 'En stock'}</span>
                  </span>
                  <button
                    type="button"
                    className="gv-fcard-add"
                    aria-label={`Ajouter ${lot.name} au devis`}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); add(lot); navigate('/cart'); }}
                  >
                    <ShoppingBag size={18} weight="bold" />
                  </button>
                </div>
                <div style={{ padding: 'var(--space-4) var(--space-5) var(--space-5)' }}>
                  <span style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-ink-muted)' }}>{lot.category}</span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-lg)', color: 'var(--color-ink)', margin: '0.15rem 0 0.3rem' }}>{lot.name}</h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', margin: '0 0 var(--space-3)', lineHeight: 'var(--leading-snug)' }}>{lot.tagline}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                    <strong style={{ color: 'var(--color-brand)', fontFeatureSettings: 'var(--font-tnum)', fontSize: 'var(--text-md)' }}>{lot.price}<span style={{ fontWeight: 'var(--weight-regular)', color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)' }}> /kg</span></strong>
                    {lot.wasPrice && lot.offer && <span style={{ textDecoration: 'line-through', color: 'var(--color-ink-faint)', fontSize: 'var(--text-sm)', fontFeatureSettings: 'var(--font-tnum)' }}>{lot.wasPrice}</span>}
                    {lot.offer && <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', color: 'var(--gold-700)', background: 'var(--gold-300)', padding: '0.1rem 0.45rem', borderRadius: 'var(--radius-pill)' }}>{lot.offer}</span>}
                  </div>
                </div>
              </a>
            </BlurReveal>
          ))}
        </div>

        <Button variant="secondary" onClick={() => navigate('/shop')}>
          Voir les {LOTS.length} lots <ArrowRight size={16} weight="bold" />
        </Button>
      </section>
    </div>

    {/* 3. Le constat — full-bleed dark narrative band */}
    <section style={{ background: 'linear-gradient(160deg, var(--green-800), var(--green-900))', color: '#fff' }}>
      <div style={bandInner}>
        <div className="gv-constat">
          <Reveal className="gv-constat-media">
            <img src={CONSTAT_IMG} alt="Fleur CBD inspectée à la ferme avant d’entrer en vitrine" loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </Reveal>
          <Reveal>
            <span style={goldTag}>Le constat</span>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-2xl)',
              lineHeight: 'var(--leading-tight)', letterSpacing: '-0.015em', margin: 'var(--space-3) 0 var(--space-4)',
              textWrap: 'balance',
            }}>
              Fini les mauvaises surprises à la réception.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.82)', maxWidth: '46ch', margin: 0, lineHeight: 'var(--leading-normal)' }}>
              Vous avez déjà commandé un lot «&nbsp;premium&nbsp;» livré sec, mal trimé ou sans la moindre analyse. Nous, on fait le tri en amont, et on assume ce qu’on vend.
            </p>
            <ol style={{ listStyle: 'none', margin: 'var(--space-6) 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {CONSTAT.map((item, i) => (
                <li key={item.t} style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'baseline', paddingTop: 'var(--space-4)', borderTop: '1px solid rgba(255,255,255,0.14)' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', color: 'var(--gold-300)', fontWeight: 600, lineHeight: 1, flexShrink: 0, fontFeatureSettings: 'var(--font-tnum)' }}>0{i + 1}</span>
                  <span>
                    <strong style={{ display: 'block', color: '#fff', fontSize: 'var(--text-md)', marginBottom: '2px' }}>{item.t}</strong>
                    <span style={{ color: 'rgba(255,255,255,0.72)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-snug)' }}>{item.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>

    {/* 4. Catalogue — bento (boty feature-section pattern) */}
    <div style={containerStyle}>
      <section className="gv-section" style={{ alignItems: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '54ch' }}>
          <BlurReveal as="h2" style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 500,
            color: 'var(--color-brand)', lineHeight: 'var(--leading-tight)', letterSpacing: '-0.015em',
            margin: '0 0 var(--space-3)', textWrap: 'balance',
          }}>
            Un catalogue vivant, classé à votre façon
          </BlurReveal>
          <BlurReveal as="p" delay={120} style={{ color: 'var(--color-ink-muted)', margin: 0 }}>
            De l'indoor dense au plein air cultivé au soleil, du trim en vrac au kief tamisé à sec.
          </BlurReveal>
        </div>

        <div className="gv-bento" style={{ width: '100%' }}>
          {/* Left tall tile — photographed lot by lot */}
          <BlurReveal className="gv-bento-tile gv-bento-lg gv-soft-shadow">
            <img className="gv-bento-img" src={BENTO_IMG.left} alt="Fleur CBD photographiée telle quelle" loading="lazy" />
            <div className="gv-bento-caption">
              <strong style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-lg)', color: 'var(--color-ink)', marginBottom: '0.35rem' }}>
                Photographié lot par lot
              </strong>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', lineHeight: 'var(--leading-snug)' }}>
                Chaque référence est prise en photo telle quelle, mise à jour chaque semaine. Ce que vous voyez est ce que vous recevez.
              </span>
            </div>
          </BlurReveal>

          {/* Top-right dark tile — profiles + category quick-links */}
          <BlurReveal delay={100} className="gv-bento-tile gv-bento-dark gv-soft-shadow">
            <img className="gv-bento-img" src={BENTO_IMG.top} alt="" loading="lazy" />
            <div className="gv-bento-scrim" />
            <div className="gv-bento-body">
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-xl)', color: '#fff', margin: '0 0 var(--space-4)', lineHeight: 'var(--leading-tight)' }}>
                Tous les profils, au kilo
              </h3>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {[
                  { Icon: Lightbulb, label: 'Indoor & glasshouse', cat: 'Indoor' },
                  { Icon: Sun, label: 'Plein air & greenhouse', cat: 'Outdoor' },
                  { Icon: Sparkle, label: 'Kief, vrac & trim', cat: 'Kief' },
                ].map(({ Icon, label, cat }) => (
                  <li key={label}>
                    <a
                      href={`/shop?cat=${cat}`}
                      onClick={(e) => { e.preventDefault(); navigate(`/shop?cat=${cat}`); }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'rgba(255,255,255,0.92)', textDecoration: 'none', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)' }}
                    >
                      <Icon size={17} weight="bold" color="var(--gold-300)" /> {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </BlurReveal>

          {/* Bottom-right light tile — traceability */}
          <BlurReveal delay={200} className="gv-bento-tile gv-bento-light gv-soft-shadow">
            <img className="gv-bento-img" src={BENTO_IMG.bottom} alt="" loading="lazy" />
            <div className="gv-bento-scrim-light" />
            <div className="gv-bento-body">
              <SealCheck size={30} weight="duotone" color="var(--color-brand)" />
              <span style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-brand)', fontWeight: 'var(--weight-bold)', marginTop: 'var(--space-2)' }}>Traçabilité</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-xl)', color: 'var(--color-ink)', margin: '0.15rem 0 0.4rem' }}>Documents inclus</h3>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', lineHeight: 'var(--leading-snug)', maxWidth: '28ch' }}>COA par lot, paperasse export prête à partir.</span>
            </div>
          </BlurReveal>
        </div>

        <Button variant="secondary" onClick={() => navigate('/shop')}>
          Explorer le catalogue <ArrowRight size={16} weight="bold" />
        </Button>
      </section>
    </div>

    {/* 5. Ce qui nous sépare des autres — full-bleed dark comparison */}
    <section style={{ background: 'linear-gradient(180deg, var(--green-900), var(--green-800))', color: '#fff' }}>
      <div style={bandInner}>
        <Reveal style={{ maxWidth: '52ch', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
          <span style={goldTag}>Sans filtre</span>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-2xl)',
            lineHeight: 'var(--leading-tight)', letterSpacing: '-0.015em', margin: 'var(--space-3) 0 0', textWrap: 'balance',
          }}>
            Ce qui nous sépare des autres.
          </h2>
        </Reveal>
        <Reveal>
          <div className="gv-compare">
            <div style={cmpHead}>Le critère</div>
            <div className="cmp-lambda" style={cmpHead}>Fournisseur lambda</div>
            <div style={{ ...cmpHead, color: 'var(--gold-300)', background: usTint, fontWeight: 'var(--weight-black)', letterSpacing: '0.02em' }}>Good Vibes</div>
            {COMPARE.map((r) => (
              <React.Fragment key={r.c}>
                <div style={{ ...cmpCell, borderTop: cmpTop, fontWeight: 'var(--weight-semibold)', color: '#fff' }}>{r.c}</div>
                <div className="cmp-lambda" style={{ ...cmpCell, borderTop: cmpTop, borderLeft: cmpLeft }}>
                  <XCircle size={18} weight="fill" color="var(--color-sale-coral)" style={{ flexShrink: 0 }} />
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 'var(--text-sm)' }}>{r.lambda}</span>
                </div>
                <div style={{ ...cmpCell, borderTop: cmpTop, borderLeft: cmpLeft, background: usTint }}>
                  <CheckCircle size={18} weight="fill" color="var(--gold-300)" style={{ flexShrink: 0 }} />
                  <span style={{ color: '#fff', fontSize: 'var(--text-sm)', fontWeight: 500 }}>{r.us}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </Reveal>
      </div>
    </section>

    {/* 6. Kind Words — vertical testimonial marquee */}
    <div style={containerStyle}>
      <section className="gv-section" style={{ alignItems: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '50ch' }}>
          <BlurReveal as="h2" style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 500,
            color: 'var(--color-brand)', lineHeight: 'var(--leading-tight)', letterSpacing: '-0.015em',
            margin: '0 0 var(--space-3)', textWrap: 'balance',
          }}>
            Ils nous font confiance
          </BlurReveal>
          <BlurReveal as="p" delay={120} style={{ color: 'var(--color-ink-muted)', margin: 0 }}>
            Revendeurs, distributeurs et boutiques qui recommandent au kilo, saison après saison.
          </BlurReveal>
        </div>

        <div className="gv-kw" style={{ width: '100%' }}>
          <div className="gv-kw-fade-t" />
          <div className="gv-kw-fade-b" />
          {[[0, 3, 6], [1, 4, 7], [2, 5, 8]].map((col, ci) => (
            <div className="gv-kw-col" key={ci}>
              <div className={`gv-kw-track ${ci === 1 ? 'up' : 'down'}`}>
                {[...col, ...col].map((idx, k) => {
                  const t = KWORDS[idx];
                  return (
                    <figure key={`${ci}-${k}`} className="gv-kw-card gv-soft-shadow" style={{ margin: 0 }}>
                      <div style={{ display: 'flex', gap: '2px', marginBottom: 'var(--space-3)' }}>
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} size={15} weight="fill" color="var(--color-accent-gold)" />
                        ))}
                      </div>
                      <blockquote style={{
                        margin: '0 0 var(--space-4)', fontFamily: 'var(--font-display)', fontWeight: 500,
                        fontSize: 'var(--text-md)', color: 'var(--color-ink)', lineHeight: 'var(--leading-snug)',
                      }}>
                        «&nbsp;{t.text}&nbsp;»
                      </blockquote>
                      <figcaption style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                        <div>
                          <div style={{ fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>{t.name}</div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>{t.place}</div>
                        </div>
                        <span style={{
                          fontSize: 'var(--text-xs)', color: 'var(--color-brand)', background: 'var(--color-brand-wash)',
                          padding: '0.2rem 0.55rem', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap',
                        }}>{t.lot}</span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>

    {/* 7. Contact — full-bleed closing band */}
    <section style={{ background: 'linear-gradient(160deg, var(--green-800), var(--green-900))', color: '#fff' }}>
      <div style={bandInner}>
        <div className="gv-contact">
          <Reveal>
            <span style={goldTag}>Contact</span>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-2xl)',
              lineHeight: 'var(--leading-tight)', letterSpacing: '-0.015em', margin: 'var(--space-3) 0 var(--space-4)',
              textWrap: 'balance',
            }}>
              Parlons de votre prochain lot.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.82)', maxWidth: '46ch', margin: '0 0 var(--space-5)', lineHeight: 'var(--leading-normal)' }}>
              Une question sur un lot, un COA ou un volume ? Notre équipe répond en direct, du lundi au vendredi. Premier échantillon offert pour tester la qualité en main.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
              <a href="https://wa.me/33600000000" target="_blank" rel="noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', textDecoration: 'none',
                background: 'var(--gold-300)', color: 'var(--gold-700)', fontWeight: 'var(--weight-bold)',
                padding: '0.75rem 1.3rem', borderRadius: 'var(--radius-pill)',
              }}>
                <WhatsappLogo size={18} weight="fill" /> Discuter sur WhatsApp
              </a>
              <a href="mailto:pro@goodvibes.eu" style={{
                display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', textDecoration: 'none',
                border: '1px solid rgba(255,255,255,0.35)', color: '#fff', fontWeight: 'var(--weight-semibold)',
                padding: '0.75rem 1.3rem', borderRadius: 'var(--radius-pill)',
              }}>
                <EnvelopeSimple size={18} weight="bold" /> Nous écrire
              </a>
            </div>
          </Reveal>

          <Reveal>
            <div style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 'var(--radius-card)', padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)',
            }}>
              {[
                { Icon: WhatsappLogo, label: 'WhatsApp', value: '+33 6 00 00 00 00', href: 'https://wa.me/33600000000' },
                { Icon: EnvelopeSimple, label: 'E-mail', value: 'pro@goodvibes.eu', href: 'mailto:pro@goodvibes.eu' },
                { Icon: Phone, label: 'Téléphone', value: '+33 1 23 45 67 89', href: 'tel:+33123456789' },
              ].map(({ Icon, label, value, href }, i) => (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-3)', textDecoration: 'none', color: '#fff',
                  padding: 'var(--space-3) 0', borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.12)',
                }}>
                  <span style={{ display: 'inline-flex', width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-pill)', background: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={20} weight="duotone" color="var(--gold-300)" />
                  </span>
                  <span style={{ lineHeight: 1.3 }}>
                    <span style={{ display: 'block', fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
                    <strong style={{ fontSize: 'var(--text-md)', fontFeatureSettings: 'var(--font-tnum)' }}>{value}</strong>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    </>
  );
}
