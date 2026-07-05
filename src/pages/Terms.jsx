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

export default function Terms() {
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
          Conditions générales de vente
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
          Les présentes conditions régissent toute relation commerciale entre Good Vibes et ses clients professionnels pour l'achat en gros de fleurs CBD.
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

      {/* Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-7)' }}>

        <Section>
          <H2>1. Objet</H2>
          <P>
            Les présentes Conditions Générales de Vente (CGV) définissent les droits et obligations des parties dans le cadre de la vente en gros de fleurs et extraits de CBD par Good Vibes à ses clients professionnels. Toute commande implique l'acceptation pleine et entière des présentes CGV. Les CGV prévalent sur tout document contraire émanant du client, sauf accord écrit préalable.
          </P>
        </Section>

        <Section>
          <H2>2. Clientèle professionnelle uniquement</H2>
          <P>
            Good Vibes vend exclusivement à des professionnels agissant dans le cadre de leur activité commerciale : revendeurs, distributeurs, fabricants, et toute personne morale ou physique immatriculée disposant d'un numéro SIRET valide ou d'un équivalent dans un autre État membre de l'Union européenne.
          </P>
          <P>
            L'accès au catalogue et la passation de toute commande sont interdits aux particuliers et aux mineurs. Le client déclare avoir au minimum 18 ans et agir à titre professionnel. Good Vibes se réserve le droit de refuser toute commande en l'absence de justificatif d'activité professionnelle valide.
          </P>
        </Section>

        <Section>
          <H2>3. Produits et conformité</H2>
          <P>
            Les produits proposés au catalogue sont des fleurs et extraits de chanvre (Cannabis sativa L.) dont la teneur en THC est inférieure à 0,3 % (seuil réglementaire UE), conformément au Règlement (UE) 2021/2115 et aux législations nationales applicables.
          </P>
          <UL
            items={[
              'Chaque lot est accompagné d\'un certificat d\'analyse (COA) établi par un laboratoire accrédité, rattaché au lot exact concerné.',
              'Les COA sont téléchargeables depuis les fiches lot du catalogue ou communiqués sur demande avant commande.',
              'Good Vibes ne garantit pas la conformité de la revente avec les réglementations nationales propres au pays du client. Il appartient au client de vérifier la légalité de l\'activité dans son pays.',
            ]}
          />
        </Section>

        <Divider />

        <Section>
          <H2>4. Prix</H2>
          <P>
            Tous les prix affichés sont exprimés hors taxes (HT), au kilogramme. La TVA n'est pas facturée aux clients professionnels établis dans un autre État membre de l'UE ayant communiqué leur numéro de TVA intracommunautaire valide (auto-liquidation). Pour les clients français, la TVA applicable est ajoutée à la facturation.
          </P>
          <UL
            items={[
              'Les paliers dégressifs sont affichés sur chaque fiche lot et appliqués automatiquement au devis selon le volume commandé.',
              'Les prix sont valables dans la limite des stocks disponibles et peuvent être modifiés sans préavis pour les nouvelles commandes.',
              'Un devis accepté et confirmé par acompte ou bon de commande signé est ferme pour la durée de validité mentionnée.',
            ]}
          />
        </Section>

        <Section>
          <H2>5. Devis et commandes</H2>
          <P>
            Les commandes se passent via WhatsApp ou par e-mail professionnel à{' '}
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
            . Le client compose son panier sur le site et transmet sa sélection pour obtenir un devis personnalisé.
          </P>
          <UL
            items={[
              'Chaque devis est valable 24 heures à compter de son émission, sauf mention contraire.',
              'La commande devient ferme à réception du règlement de l\'acompte ou d\'un bon de commande signé.',
              'Le panachage entre plusieurs lots est possible dans la limite des minimums de commande par lot précisés sur chaque fiche.',
              'Good Vibes se réserve le droit d\'annuler un devis en cas d\'épuisement imprévu du stock entre son émission et sa confirmation.',
            ]}
          />
        </Section>

        <Divider />

        <Section>
          <H2>6. Livraison</H2>
          <P>
            Les commandes sont expédiées sous 48 heures ouvrées à compter de la confirmation de commande (réception de l'acompte ou du bon de commande signé). Ce délai est indicatif et ne constitue pas un engagement contractuel en cas de force majeure ou de perturbation logistique.
          </P>
          <UL
            items={[
              'Tous les documents nécessaires au transport et à l\'export UE (facture commerciale, liste de colisage, COA) sont inclus dans l\'envoi.',
              'Les risques de perte et de dommage sont transférés au client dès la remise des marchandises au transporteur.',
              'Les frais de port sont précisés au devis selon le volume et la destination. La livraison franco de port peut être applicable au-delà d\'un certain volume (précisé sur devis).',
              'En cas de dommage à la livraison, le client doit émettre des réserves écrites auprès du transporteur au moment de la réception.',
            ]}
          />
        </Section>

        <Section>
          <H2>7. Paiement</H2>
          <P>
            Le règlement s'effectue par virement bancaire sur le compte indiqué sur la facture. Aucun paiement par carte bancaire n'est accepté.
          </P>
          <UL
            items={[
              'Pour les nouveaux clients : paiement intégral avant expédition.',
              'Pour les clients réguliers : conditions de paiement convenues par écrit (acompte de 50 % à la commande, solde avant expédition, ou conditions nettes à 30 jours sur historique de commande établi).',
              'Tout retard de paiement entraîne l\'application d\'une pénalité de retard égale à 3 fois le taux d\'intérêt légal en vigueur, ainsi qu\'une indemnité forfaitaire de recouvrement de 40 euros, conformément à l\'article L. 441-10 du Code de commerce.',
            ]}
          />
        </Section>

        <Divider />

        <Section>
          <H2>8. Retours et réclamations</H2>
          <P>
            Toute réclamation relative à un défaut de conformité ou à un manquant doit être signalée par e-mail dans un délai de 48 heures ouvrées après réception des marchandises.
          </P>
          <UL
            items={[
              'En cas de litige sur la qualité, le COA du lot concerné fait foi. Une contre-analyse peut être proposée d\'un commun accord.',
              'Aucun retour n\'est accepté sans accord préalable écrit de Good Vibes. Les frais de retour sont à la charge du client sauf si la non-conformité est avérée.',
              'Les produits retournés sans accord ou endommagés du fait du client ne donnent lieu à aucun remboursement.',
            ]}
          />
        </Section>

        <Section>
          <H2>9. Responsabilité</H2>
          <P>
            Good Vibes garantit la conformité des produits aux normes en vigueur dans l'UE au moment de leur expédition (teneur en THC inférieure à 0,3 %, COA disponible). La responsabilité de Good Vibes est limitée au montant de la commande concernée.
          </P>
          <P>
            Good Vibes n'est pas responsable : de l'usage final des produits par le client ou ses propres clients ; de la conformité de la revente avec les réglementations nationales du pays de destination ; des dommages indirects, pertes de chiffre d'affaires ou préjudices consécutifs.
          </P>
          <P style={{ margin: 0 }}>
            Il appartient au client de s'assurer que son activité de revente respecte la réglementation locale applicable dans chaque pays de distribution.
          </P>
        </Section>

        <Divider />

        <Section>
          <H2>10. Droit applicable et juridiction compétente</H2>
          <P>
            Les présentes CGV sont soumises au droit français. En cas de litige, les parties s'engagent à rechercher une solution amiable avant toute action judiciaire. À défaut d'accord, le litige sera soumis à la compétence exclusive des tribunaux de Paris, nonobstant pluralité de défendeurs ou appel en garantie.
          </P>
          <P style={{ margin: 0 }}>
            Pour toute question relative aux présentes conditions, contactez-nous à{' '}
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
