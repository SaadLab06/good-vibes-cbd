import React from 'react';
import { SealCheck, Truck, CheckCircle, Scales, ArrowRight } from '@phosphor-icons/react';
import { useRouter, Link } from '../router.jsx';
import { Button } from '../components.jsx';

const pxImg = (id, w, h) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

const VALUES = [
  {
    Icon: SealCheck,
    title: 'COA sur chaque lot',
    desc: "Certificat d'analyse de laboratoire accrédité, rattaché au lot exact que vous commandez. Jamais une analyse de cuvée type.",
  },
  {
    Icon: Scales,
    title: 'Tarifé au kilo',
    desc: 'Prix hors taxes au kilo, paliers dégressifs affichés clairement. Pas de marge cachée, pas de renégociation en dernière minute.',
  },
  {
    Icon: Truck,
    title: 'Expédition sous 48 h',
    desc: "Préparation le jour même, envoi sous 48 heures ouvrées avec tous les documents nécessaires à la revente ou à l'export UE.",
  },
  {
    Icon: CheckCircle,
    title: 'Réservé aux professionnels',
    desc: "Accès exclusif aux revendeurs, distributeurs et fabricants disposant d'un numéro de SIRET ou d'un équivalent UE valide.",
  },
];

export default function About() {
  const { navigate } = useRouter();

  return (
    <>
      <style>{`
        .gva-story {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(2rem, 4vw, 4.5rem);
          align-items: center;
        }
        .gva-story-img {
          border-radius: 20px;
          overflow: hidden;
          aspect-ratio: 4 / 4.8;
          box-shadow: var(--shadow-lift);
        }
        .gva-story-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gva-story-img:hover img { transform: scale(1.04); }
        @media (max-width: 800px) {
          .gva-story { grid-template-columns: 1fr; }
          .gva-story-img { aspect-ratio: 16 / 10; order: -1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .gva-story-img:hover img { transform: none; }
        }
      `}</style>

      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: 'var(--space-7) var(--space-gutter)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-section)',
        }}
      >
        {/* Page header */}
        <header>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-2xl)',
              fontWeight: 500,
              color: 'var(--color-brand)',
              lineHeight: 'var(--leading-tight)',
              letterSpacing: '-0.02em',
              margin: '0 0 var(--space-4)',
              textWrap: 'balance',
            }}
          >
            À propos de Good Vibes
          </h1>
          <p
            style={{
              color: 'var(--color-ink-muted)',
              fontFamily: 'var(--font-sans)',
              fontSize: 'var(--text-md)',
              lineHeight: 'var(--leading-normal)',
              maxWidth: '65ch',
              margin: 0,
            }}
          >
            Good Vibes est un négociant en fleurs CBD en gros, dédié aux revendeurs professionnels en France et dans l'Union européenne. Nous sélectionnons chaque lot en amont, fournissons les analyses et expédions sous 48 heures.
          </p>
        </header>

        {/* Brand story + image */}
        <section className="gva-story">
          <div>
            <p
              style={{
                color: 'var(--color-ink)',
                fontFamily: 'var(--font-sans)',
                lineHeight: 'var(--leading-normal)',
                margin: '0 0 var(--space-5)',
              }}
            >
              Good Vibes est né d'un constat simple : trop de professionnels du CBD reçoivent des lots qui ne correspondent pas à ce qui était annoncé, sans analyse fiable et sans interlocuteur réel. Nous avons voulu faire autrement, en assumant pleinement chaque référence que nous mettons en vente.
            </p>
            <p
              style={{
                color: 'var(--color-ink)',
                fontFamily: 'var(--font-sans)',
                lineHeight: 'var(--leading-normal)',
                margin: '0 0 var(--space-5)',
              }}
            >
              Les lots sont sourcés auprès de fermes partenaires en Union européenne, sélectionnées sur la régularité et la traçabilité. Avant de figurer au catalogue, chaque référence est ouverte, examinée et notée. Un certificat d'analyse (COA) de laboratoire accrédité accompagne chaque lot, rattaché à la référence exacte que vous recevez, jamais à une cuvée type.
            </p>
            <p
              style={{
                color: 'var(--color-ink)',
                fontFamily: 'var(--font-sans)',
                lineHeight: 'var(--leading-normal)',
                margin: 0,
              }}
            >
              La tarification est simple : prix hors taxes au kilo, paliers dégressifs lisibles, expédition documentée sous 48 heures. Pas de négociation floue, pas de frais cachés découverts à la facturation.
            </p>
          </div>

          <div className="gva-story-img">
            <img
              src={pxImg(7584671, 820, 984)}
              alt="Fleur CBD sélectionnée par lot avant mise en catalogue"
              loading="lazy"
            />
          </div>
        </section>

        {/* Values — divided row, not boxed cards */}
        <section>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-xl)',
              fontWeight: 500,
              color: 'var(--color-brand)',
              lineHeight: 'var(--leading-tight)',
              margin: '0 0 var(--space-5)',
            }}
          >
            Ce que nous garantissons
          </h2>

          <div role="list" style={{ display: 'flex', flexDirection: 'column' }}>
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                role="listitem"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-5)',
                  padding: 'var(--space-5) 0',
                  borderTop: '1px solid var(--color-line)',
                  borderBottom: i === VALUES.length - 1 ? '1px solid var(--color-line)' : 'none',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '2.75rem',
                    height: '2.75rem',
                    borderRadius: 'var(--radius-btn)',
                    background: 'var(--color-brand-wash)',
                    flexShrink: 0,
                  }}
                >
                  <v.Icon size={22} weight="duotone" color="var(--color-brand)" />
                </span>
                <div>
                  <strong
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 600,
                      fontSize: 'var(--text-md)',
                      color: 'var(--color-ink)',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {v.title}
                  </strong>
                  <span
                    style={{
                      color: 'var(--color-ink-muted)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'var(--text-sm)',
                      lineHeight: 'var(--leading-normal)',
                    }}
                  >
                    {v.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section
          style={{
            background: 'var(--color-brand-wash)',
            borderRadius: 'var(--radius-card)',
            padding: 'var(--space-6)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-4)',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: 'var(--text-lg)',
                color: 'var(--color-brand)',
                margin: '0 0 var(--space-2)',
                lineHeight: 'var(--leading-tight)',
              }}
            >
              Prêt à consulter les lots disponibles ?
            </p>
            <p
              style={{
                color: 'var(--color-ink-muted)',
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-sm)',
                margin: 0,
                lineHeight: 'var(--leading-normal)',
              }}
            >
              Une question avant de passer commande ?{' '}
              <Link
                to="/contact"
                style={{
                  color: 'var(--color-brand)',
                  fontWeight: 'var(--weight-semibold)',
                  textDecoration: 'none',
                }}
              >
                Contactez-nous
              </Link>
              .
            </p>
          </div>
          <Button variant="primary" onClick={() => navigate('/shop')}>
            Voir le catalogue <ArrowRight size={16} weight="bold" />
          </Button>
        </section>
      </div>
    </>
  );
}
