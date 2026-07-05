import React from 'react';

const H2 = ({ children }) => (
  <h2
    style={{
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-xl)',
      fontWeight: 500,
      color: 'var(--color-brand)',
      lineHeight: 'var(--leading-tight)',
      margin: '0 0 var(--space-4)',
      letterSpacing: '-0.01em',
    }}
  >
    {children}
  </h2>
);

const P = ({ children, style }) => (
  <p
    style={{
      color: 'var(--color-ink)',
      fontFamily: 'var(--font-sans)',
      lineHeight: 'var(--leading-normal)',
      maxWidth: '70ch',
      margin: '0 0 var(--space-4)',
      ...style,
    }}
  >
    {children}
  </p>
);

const UL = ({ items }) => (
  <ul
    style={{
      color: 'var(--color-ink)',
      fontFamily: 'var(--font-sans)',
      lineHeight: 'var(--leading-normal)',
      paddingLeft: 'var(--space-5)',
      margin: '0 0 var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
    }}
  >
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

const Divider = () => (
  <hr
    style={{
      border: 'none',
      borderTop: '1px solid var(--color-line)',
      margin: 'var(--space-6) 0',
    }}
  />
);

const Section = ({ children }) => (
  <section style={{ display: 'flex', flexDirection: 'column' }}>{children}</section>
);

export default function Privacy() {
  return (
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
          Politique de confidentialité
        </h1>
        <p
          style={{
            color: 'var(--color-ink-muted)',
            fontFamily: 'var(--font-sans)',
            fontSize: 'var(--text-md)',
            lineHeight: 'var(--leading-normal)',
            maxWidth: '65ch',
            margin: '0 0 var(--space-3)',
          }}
        >
          Good Vibes s'engage à protéger les données personnelles de ses clients et prospects professionnels.
        </p>
        <p
          style={{
            color: 'var(--color-ink-muted)',
            fontFamily: 'var(--font-sans)',
            fontSize: 'var(--text-sm)',
            margin: 0,
          }}
        >
          Dernière mise à jour : juillet 2026
        </p>
      </header>

      {/* Sections group 1 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-7)' }}>

        <Section>
          <H2>1. Données collectées</H2>
          <P>
            Dans le cadre de nos activités de vente en gros de fleurs CBD, nous collectons les données suivantes :
          </P>
          <UL
            items={[
              'Informations d\'identification professionnelle : dénomination sociale, numéro SIRET ou équivalent UE, forme juridique.',
              'Coordonnées de contact : nom et prénom du représentant, adresse e-mail professionnelle, numéro de téléphone.',
              'Données de communication : contenu des messages envoyés via le formulaire de contact, par e-mail ou via WhatsApp.',
              'Données de navigation : adresse IP, type de navigateur, pages consultées, date et heure de visite, à des fins de sécurité et de statistiques internes.',
            ]}
          />
          <P>
            Nous ne collectons pas de données personnelles sensibles au sens du Règlement général sur la protection des données (RGPD).
          </P>
        </Section>

        <Section>
          <H2>2. Finalités du traitement</H2>
          <P>Vos données sont traitées pour les finalités suivantes :</P>
          <UL
            items={[
              'Répondre à vos demandes de renseignements sur les lots, les COA et les conditions de prix.',
              'Établir et envoyer des devis commerciaux personnalisés.',
              'Assurer le suivi des commandes, la gestion des livraisons et la communication des documents d\'export.',
              'Respecter nos obligations légales et réglementaires, notamment en matière de facturation et de conservation comptable.',
              'Améliorer notre catalogue et nos services sur la base d\'analyses statistiques anonymisées.',
            ]}
          />
        </Section>

        <Section>
          <H2>3. Base légale (RGPD)</H2>
          <P>
            Chaque traitement repose sur une base légale au sens de l'article 6 du RGPD :
          </P>
          <UL
            items={[
              'Exécution du contrat (art. 6.1.b) : traitement nécessaire à la gestion de la relation commerciale, à l\'établissement des devis et à l\'organisation des livraisons.',
              'Intérêt légitime (art. 6.1.f) : réponse aux demandes entrantes, suivi commercial, sécurisation du site.',
              'Obligation légale (art. 6.1.c) : conservation des documents comptables et fiscaux conformément au droit français.',
            ]}
          />
        </Section>

        <Divider />

        <Section>
          <H2>4. Durée de conservation</H2>
          <P>
            Nous conservons vos données aussi longtemps que nécessaire au regard des finalités décrites ci-dessus :
          </P>
          <UL
            items={[
              'Données de contact et échanges commerciaux : 3 ans à compter du dernier contact ou de la dernière commande.',
              'Factures et documents comptables : 10 ans conformément aux obligations légales françaises.',
              'Données de navigation et logs : 12 mois maximum.',
            ]}
          />
          <P>
            A l'issue de ces durées, les données sont supprimées ou anonymisées de manière irréversible.
          </P>
        </Section>

        <Section>
          <H2>5. Partage des données</H2>
          <P>
            Good Vibes ne revend ni ne cède vos données personnelles à des tiers à des fins commerciales. Les données peuvent être communiquées aux catégories de destinataires suivantes, dans le strict cadre de l'exécution des finalités décrites :
          </P>
          <UL
            items={[
              'Prestataire d\'hébergement et d\'infrastructure technique (serveurs situés dans l\'UE).',
              'Transporteurs et opérateurs logistiques, uniquement pour les informations nécessaires à la livraison.',
              'Expert-comptable et cabinet d\'audit, pour les obligations fiscales et comptables.',
              'Autorités compétentes, sur réquisition légale.',
            ]}
          />
        </Section>

        <Divider />

        <Section>
          <H2>6. Vos droits</H2>
          <P>
            Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants sur vos données personnelles :
          </P>
          <UL
            items={[
              'Droit d\'accès : obtenir confirmation du traitement et une copie des données vous concernant.',
              'Droit de rectification : corriger des données inexactes ou incomplètes.',
              'Droit à l\'effacement : demander la suppression de vos données, sous réserve des obligations légales de conservation.',
              'Droit d\'opposition : vous opposer au traitement fondé sur l\'intérêt légitime.',
              'Droit à la limitation : obtenir la suspension du traitement dans les cas prévus par le RGPD.',
              'Droit à la portabilité : recevoir vos données dans un format structuré et lisible par machine, pour les traitements fondés sur le contrat ou le consentement.',
            ]}
          />
          <P>
            Pour exercer vos droits, adressez votre demande par e-mail à{' '}
            <a
              href="mailto:pro@goodvibes.eu"
              style={{
                color: 'var(--color-brand)',
                textDecoration: 'none',
                fontWeight: 'var(--weight-semibold)',
              }}
            >
              pro@goodvibes.eu
            </a>
            , en indiquant votre identité et la nature de votre demande. Nous répondons dans un délai maximum de 30 jours. Vous disposez également du droit d'introduire une réclamation auprès de la CNIL (www.cnil.fr).
          </P>
        </Section>

        <Section>
          <H2>7. Cookies</H2>
          <P>
            Notre site utilise uniquement des cookies techniques strictement nécessaires au fonctionnement du service (maintien de la session, gestion du panier de devis). Ces cookies ne nécessitent pas votre consentement préalable.
          </P>
          <P>
            Nous n'utilisons pas de cookies publicitaires, de traceurs tiers ni d'outils d'analyse comportementale.
          </P>
        </Section>

        <Divider />

        <Section>
          <H2>8. Responsable du traitement</H2>
          <P style={{ margin: 0 }}>
            Le responsable du traitement des données est Good Vibes, négociant en fleurs CBD en gros. Pour toute question relative à la présente politique ou à l'exercice de vos droits, contactez-nous à l'adresse{' '}
            <a
              href="mailto:pro@goodvibes.eu"
              style={{
                color: 'var(--color-brand)',
                textDecoration: 'none',
                fontWeight: 'var(--weight-semibold)',
              }}
            >
              pro@goodvibes.eu
            </a>
            .
          </P>
        </Section>

      </div>
    </div>
  );
}
