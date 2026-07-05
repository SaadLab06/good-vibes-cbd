import React, { useState } from 'react';
import { Badge, Button, TierTable, Stepper, SectionHead, ProductCard, EmptyState } from '../components.jsx';
import { getLot, tiersFor, activeTier, euro, LOTS } from '../data.js';
import { useCart } from '../cart.jsx';
import { useRouter, Link } from '../router.jsx';
import { Star, SealCheck, CheckCircle, Truck, Package, CaretDown, Check } from '@phosphor-icons/react';

const container = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: 'var(--space-7) var(--space-gutter)',
};

/* Accordion section — driven entirely by the gv-acc-* classes in base.css. */
function AccordionItem({ title, open, onToggle, children }) {
  return (
    <div className="gv-acc-item">
      <button
        className="gv-acc-btn"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span>{title}</span>
        <CaretDown
          size={18}
          weight="bold"
          className={`gv-acc-chev${open ? ' open' : ''}`}
          aria-hidden="true"
        />
      </button>
      <div className={`gv-acc-panel${open ? ' open' : ''}`}>
        <div
          style={{
            paddingBottom: 'var(--space-5)',
            fontSize: 'var(--text-sm)',
            color: 'var(--color-ink-muted)',
            lineHeight: 'var(--leading-normal)',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

const BENEFITS = [
  { Icon: SealCheck,   label: 'COA par lot' },
  { Icon: CheckCircle, label: 'Conforme UE < 0,3 % THC' },
  { Icon: Truck,       label: 'Expédition 48 h' },
  { Icon: Package,     label: 'Panachage libre' },
];

export default function Product({ slug }) {
  const { add }       = useCart();
  const { navigate }  = useRouter();
  const [qty, setQty]         = useState(5);
  const [added, setAdded]     = useState(false);
  const [accOpen, setAccOpen] = useState([true, false, false, false]);

  const lot = getLot(slug);

  if (!lot) {
    return (
      <div style={container}>
        <EmptyState
          glyph="🔍"
          title="Lot introuvable"
          action={
            <Button variant="secondary" onClick={() => navigate('/shop')}>
              Retour à la boutique
            </Button>
          }
        >
          Nous n&apos;avons pas trouvé ce lot. Il est peut-être épuisé ou déplacé.
        </EmptyState>
      </div>
    );
  }

  const handleAdd = () => {
    add(lot, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const toggleAcc = (i) =>
    setAccOpen((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  const attrs = [
    ['Couleur',    lot.colour],
    ['Odeur',      lot.smell],
    ['Calibre',    lot.size],
    ['Notre avis', lot.take],
  ];

  const related = LOTS.filter((l) => l.slug !== lot.slug).slice(0, 3);

  const stockBadge =
    lot.stock === 'sale' ? (
      <Badge tone="sale" uppercase>{lot.stockLabel}</Badge>
    ) : (
      <Badge tone={lot.stock === 'low' ? 'stock-low' : 'stock-in'}>{lot.stockLabel}</Badge>
    );

  return (
    <div style={{ ...container, display: 'flex', flexDirection: 'column', gap: 'var(--space-7)' }}>

      {/* Breadcrumb */}
      <nav
        aria-label="Fil d'Ariane"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 'var(--space-2)',
          fontSize: 'var(--text-sm)',
          color: 'var(--color-ink-muted)',
        }}
      >
        <Link to="/" style={{ color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
          Accueil
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/shop" style={{ color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
          Boutique
        </Link>
        <span aria-hidden="true">/</span>
        <span style={{ color: 'var(--color-ink)', fontWeight: 'var(--weight-semibold)' }}>
          {lot.name}
        </span>
      </nav>

      {/* Two-column product layout */}
      <div className="gv-product-layout">

        {/* ─── LEFT: gallery ─── */}
        <div>
          {/* Main image in a rounded frame with botanical shadow */}
          <div
            className="gv-soft-shadow"
            style={{
              aspectRatio: '4 / 5',
              borderRadius: '22px',
              overflow: 'hidden',
            }}
          >
            <img
              src={lot.img}
              alt={`${lot.name}, fleur CBD`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>

          {/* Thumbnail row — three cropped views of the same photo */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 'var(--space-3)',
              marginTop: 'var(--space-3)',
            }}
          >
            {['center', 'top', 'bottom'].map((pos, i) => (
              <div
                key={i}
                aria-hidden="true"
                style={{
                  aspectRatio: '1',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1.5px solid var(--color-line)',
                }}
              >
                <img
                  src={lot.img}
                  alt=""
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: pos,
                    display: 'block',
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ─── RIGHT: product information ─── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>

          {/* 1. Category label — the ONE uppercase eyebrow on this page */}
          <span
            style={{
              fontSize: 'var(--text-xs)',
              fontWeight: 'var(--weight-bold)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--color-brand)',
            }}
          >
            {lot.category}
          </span>

          {/* 2 + 3. Name and tagline — grouped so they read as one unit */}
          <div>
            <h1
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-2xl)',
                fontWeight: '500',
                lineHeight: 'var(--leading-tight)',
                color: 'var(--color-ink)',
                letterSpacing: '-0.02em',
              }}
            >
              {lot.name}
            </h1>
            <p
              style={{
                margin: 'var(--space-2) 0 0',
                fontSize: 'var(--text-md)',
                fontStyle: 'italic',
                color: 'var(--color-ink-muted)',
                lineHeight: 'var(--leading-normal)',
              }}
            >
              {lot.tagline}
            </p>
          </div>

          {/* 4. Star rating — qualitative, no fabricated review count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div
              style={{ display: 'flex', gap: '3px' }}
              role="img"
              aria-label="5 étoiles sur 5"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} weight="fill" size={16} color="var(--gold-500)" aria-hidden="true" />
              ))}
            </div>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
              Lot noté et vérifié en interne
            </span>
          </div>

          {/* 5. Description */}
          <p
            style={{
              margin: 0,
              fontSize: 'var(--text-sm)',
              color: 'var(--color-ink-muted)',
              lineHeight: 'var(--leading-normal)',
            }}
          >
            {lot.desc}
          </p>

          {/* 6. Price block */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: 'var(--space-3)',
              paddingBottom: 'var(--space-3)',
              borderBottom: '1px solid var(--color-line)',
            }}
          >
            <span
              style={{
                fontFeatureSettings: 'var(--font-tnum)',
                fontWeight: 'var(--weight-black)',
                color: 'var(--color-brand)',
                fontSize: 'var(--text-xl)',
                lineHeight: 1,
              }}
            >
              {lot.price}
              <span
                style={{
                  fontWeight: 'var(--weight-regular)',
                  color: 'var(--color-ink-muted)',
                  fontSize: 'var(--text-sm)',
                  marginLeft: 'var(--space-1)',
                }}
              >
                /kg HT
              </span>
            </span>

            {lot.wasPrice && (
              <span
                style={{
                  textDecoration: 'line-through',
                  color: 'var(--color-ink-faint)',
                  fontFeatureSettings: 'var(--font-tnum)',
                  fontSize: 'var(--text-md)',
                }}
              >
                {lot.wasPrice}
              </span>
            )}

            {lot.offer && <Badge tone="offer">{lot.offer}</Badge>}

            <span style={{ marginLeft: 'auto' }}>{stockBadge}</span>
          </div>

          {/* 7. Quantity stepper in kilos, with running subtotal */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 'var(--space-4)',
            }}
          >
            <Stepper
              value={qty}
              unit="kg"
              min={1}
              onDecrease={() => setQty((q) => Math.max(1, q - 1))}
              onIncrease={() => setQty((q) => q + 1)}
            />
            <div>
              <div
                style={{
                  fontFeatureSettings: 'var(--font-tnum)',
                  fontWeight: 'var(--weight-bold)',
                  color: 'var(--color-brand)',
                  fontSize: 'var(--text-md)',
                  lineHeight: 1,
                }}
              >
                {euro(qty * lot.unit)}
              </div>
              <small style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--text-xs)' }}>
                sous-total HT
              </small>
            </div>
          </div>

          {/* 8. Volume palier table — replaces size-selector; active tier highlighted */}
          <TierTable tiers={tiersFor(lot.base)} activeIndex={activeTier(qty)} />

          {/* 9. Primary and secondary CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
            <Button
              variant="primary"
              size="lg"
              onClick={handleAdd}
              style={{ flex: '1 1 auto', gap: 'var(--space-2)' }}
            >
              {added ? (
                <>
                  <Check weight="bold" size={18} aria-hidden="true" />
                  Ajouté au devis
                </>
              ) : (
                'Ajouter au devis'
              )}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/cart')}
              style={{ flex: '1 1 auto' }}
            >
              Voir le panier
            </Button>
          </div>

          {/* 10. Benefits row — icon over label, no boxes */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 'var(--space-3)',
              paddingTop: 'var(--space-4)',
              borderTop: '1px solid var(--color-line)',
            }}
          >
            {BENEFITS.map(({ Icon, label }) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  textAlign: 'center',
                }}
              >
                <Icon size={22} weight="regular" color="var(--color-brand)" aria-hidden="true" />
                <span
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-ink-muted)',
                    fontWeight: 'var(--weight-semibold)',
                    lineHeight: 1.3,
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* 11. Accordion — first section open by default */}
          <div>
            <AccordionItem
              title="Détails du lot"
              open={accOpen[0]}
              onToggle={() => toggleAcc(0)}
            >
              <p style={{ margin: '0 0 var(--space-3)' }}>{lot.desc}</p>

              <dl
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'max-content 1fr',
                  gap: 'var(--space-1) var(--space-4)',
                  margin: '0 0 var(--space-3)',
                }}
              >
                {attrs.map(([label, value]) => (
                  <React.Fragment key={label}>
                    <dt
                      style={{
                        fontWeight: 'var(--weight-semibold)',
                        color: 'var(--color-ink)',
                      }}
                    >
                      {label}
                    </dt>
                    <dd style={{ margin: 0 }}>{value}</dd>
                  </React.Fragment>
                ))}
              </dl>

              <p
                style={{
                  margin: 0,
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-ink-faint)',
                }}
              >
                Lot {lot.batch}
              </p>
            </AccordionItem>

            <AccordionItem
              title="Analyse (COA)"
              open={accOpen[1]}
              onToggle={() => toggleAcc(1)}
            >
              <p style={{ margin: 0 }}>
                Un certificat d'analyse indépendant (COA) est joint à chaque commande pour ce
                lot exact. Il confirme la teneur en cannabinoides, l'absence de pesticides et
                la conformité aux normes européennes (THC{' '}&lt;{' '}0,3{' '}%).
                Disponible en téléchargement depuis votre espace client après validation de la
                commande.
              </p>
            </AccordionItem>

            <AccordionItem
              title="Utilisation et conservation"
              open={accOpen[2]}
              onToggle={() => toggleAcc(2)}
            >
              <p style={{ margin: 0 }}>
                Produit réservé aux professionnels du secteur CBD (revendeurs, transformateurs,
                marques). Conserver à l'abri de la lumière et de l'humidité, entre 15 et
                20 degrés. Une fois le conditionnement ouvert, consommer de préférence dans
                les 6 mois pour préserver les arômes et les taux.
              </p>
            </AccordionItem>

            <AccordionItem
              title="Livraison et documents"
              open={accOpen[3]}
              onToggle={() => toggleAcc(3)}
            >
              <p style={{ margin: 0 }}>
                Expédition sous 48{' '}h ouvrées depuis nos entrepôts européens. Documents
                d'export disponibles sur demande. Le panachage de lots est possible pour toute
                commande de palier équivalent. Tous les prix sont indiqués hors taxes (HT).
              </p>
            </AccordionItem>
          </div>

        </div>
      </div>

      {/* ─── Related lots ─── */}
      <div>
        <SectionHead kicker="Autres lots de la ferme" title="Vous aimerez aussi" />
        <div className="gv-catalogue-grid" style={{ marginTop: 'var(--space-5)' }}>
          {related.map((r) => (
            <ProductCard
              key={r.slug}
              name={r.name}
              tagline={r.tagline}
              category={r.category}
              stock={r.stock}
              stockLabel={r.stockLabel}
              price={r.price}
              wasPrice={r.wasPrice}
              offer={r.offer}
              tierHint={r.tierHint}
              media={
                <img
                  src={r.img}
                  alt={`${r.name}, fleur CBD`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              }
              onDetails={() => navigate(`/lot/${r.slug}`)}
              onAdd={() => {
                add(r);
                navigate('/cart');
              }}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
