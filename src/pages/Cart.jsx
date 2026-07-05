import React from 'react';
import { useCart } from '../cart.jsx';
import { useRouter, Link } from '../router.jsx';
import { euro, getLot } from '../data.js';
import { SectionHead, EmptyState, Button, Stepper } from '../components.jsx';

// Branded lot media placeholder — no photos exist, so every tile is the same
// radial-wash tile carrying the lot's category emoji.
function lotMedia(lot, size = 'var(--text-2xl)') {
  return (
    <span
      aria-hidden="true"
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at 30% 25%, var(--color-brand-soft), var(--color-brand-wash))',
        fontSize: size,
      }}
    >
      {(lot && lot.emoji) || '🌿'}
    </span>
  );
}

export default function Cart() {
  const { items, changeQty, remove, clear, subtotal, totalKg, count } = useCart();
  const { navigate } = useRouter();

  const page = {
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: 'var(--space-7) var(--space-gutter)',
  };

  if (items.length === 0) {
    return (
      <div style={page}>
        <SectionHead title="Votre devis" style={{ marginBottom: 'var(--space-6)' }} />
        <EmptyState
          glyph="🌿"
          title="Votre devis est vide"
          action={
            <Button variant="secondary" onClick={() => navigate('/shop')}>
              Parcourir le catalogue
            </Button>
          }
        >
          Ajoutez des lots en kilos et nous établirons le devis complet sur WhatsApp.
        </EmptyState>
      </div>
    );
  }

  return (
    <div style={page}>
      <SectionHead title="Votre devis" style={{ marginBottom: 'var(--space-6)' }} />

      <div className="gv-cart-layout">
        {/* LEFT — line items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-line)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-5)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {items.map((item, i) => {
              const lot = getLot(item.slug);
              return (
                <div
                  key={item.slug}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 'var(--space-3)',
                    padding: 'var(--space-4) 0',
                    borderTop: i === 0 ? 'none' : '1px solid var(--color-line)',
                  }}
                >
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      flex: 'none',
                      borderRadius: 'var(--radius-btn)',
                      overflow: 'hidden',
                    }}
                  >
                    {lotMedia(lot)}
                  </div>

                  <div style={{ flex: 1, minWidth: '10rem' }}>
                    <Link
                      to={`/lot/${item.slug}`}
                      style={{
                        color: 'var(--color-brand)',
                        fontWeight: 'var(--weight-bold)',
                        fontSize: 'var(--text-md)',
                        textDecoration: 'none',
                      }}
                    >
                      {item.name}
                    </Link>
                    <div
                      style={{
                        color: 'var(--color-ink-muted)',
                        fontSize: 'var(--text-sm)',
                        fontFeatureSettings: 'var(--font-tnum)',
                        marginTop: 'var(--space-1)',
                      }}
                    >
                      {euro(item.unit)}/kg
                    </div>
                  </div>

                  <Stepper
                    value={item.qty}
                    unit="kg"
                    min={1}
                    onDecrease={() => changeQty(item.slug, -1)}
                    onIncrease={() => changeQty(item.slug, 1)}
                  />

                  <span
                    style={{
                      minWidth: '5.5rem',
                      textAlign: 'right',
                      fontFeatureSettings: 'var(--font-tnum)',
                      fontWeight: 'var(--weight-bold)',
                      color: 'var(--color-ink)',
                    }}
                  >
                    {euro(item.qty * item.unit)}
                  </span>

                  <button
                    type="button"
                    aria-label="Retirer"
                    onClick={() => remove(item.slug)}
                    style={{
                      border: 0,
                      background: 'none',
                      color: 'var(--color-ink-faint)',
                      fontSize: 'var(--text-md)',
                      lineHeight: 1,
                      cursor: 'pointer',
                      padding: 'var(--space-1)',
                    }}
                  >
                    &times;
                  </button>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-3)',
            }}
          >
            <Button variant="quiet" onClick={() => clear()}>
              Vider le devis
            </Button>
            <Link
              to="/shop"
              style={{
                color: 'var(--color-brand)',
                fontWeight: 'var(--weight-semibold)',
                fontSize: 'var(--text-sm)',
                fontFamily: 'var(--font-sans)',
                textDecoration: 'none',
              }}
            >
              Continuer mes achats
            </Link>
          </div>
        </div>

        {/* RIGHT — quote summary */}
        <aside
          style={{
            position: 'sticky',
            top: 'var(--space-6)',
            alignSelf: 'start',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-line)',
            borderRadius: 'var(--radius-card)',
            padding: 'var(--space-5)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          <h3
            style={{
              margin: '0 0 var(--space-4)',
              fontSize: 'var(--text-md)',
              fontWeight: 'var(--weight-black)',
              color: 'var(--color-brand)',
            }}
          >
            Récapitulatif
          </h3>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              color: 'var(--color-ink-muted)',
              fontSize: 'var(--text-sm)',
              marginBottom: 'var(--space-2)',
            }}
          >
            <span>Lignes</span>
            <span style={{ fontFeatureSettings: 'var(--font-tnum)', color: 'var(--color-ink)' }}>{count}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              color: 'var(--color-ink-muted)',
              fontSize: 'var(--text-sm)',
              marginBottom: 'var(--space-4)',
            }}
          >
            <span>Volume total</span>
            <span style={{ fontFeatureSettings: 'var(--font-tnum)', color: 'var(--color-ink)' }}>{totalKg} kg</span>
          </div>

          <div style={{ borderTop: '1px solid var(--color-line)', paddingTop: 'var(--space-4)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 'var(--space-3)',
              }}
            >
              <span style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)' }}>Sous-total estimatif</span>
              <span
                style={{
                  fontFeatureSettings: 'var(--font-tnum)',
                  fontSize: 'var(--text-xl)',
                  fontWeight: 'var(--weight-black)',
                  color: 'var(--color-brand)',
                }}
              >
                {euro(subtotal)}
              </span>
            </div>
            <p
              style={{
                margin: '0 0 var(--space-4)',
                color: 'var(--color-ink-faint)',
                fontSize: 'var(--text-xs)',
                lineHeight: 'var(--leading-normal)',
              }}
            >
              Tarifs dégressifs confirmés sur WhatsApp &middot; virement bancaire ou conditions nettes &middot; sans paiement par carte.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/checkout')}
              style={{ width: '100%' }}
            >
              Finaliser le devis
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
