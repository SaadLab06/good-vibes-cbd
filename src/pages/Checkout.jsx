import React, { useState } from 'react';
import { useCart } from '../cart.jsx';
import { useRouter } from '../router.jsx';
import { euro } from '../data.js';
import { SectionHead, EmptyState, Button, Badge, Alert } from '../components.jsx';

const PAGE = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: 'var(--space-7) var(--space-gutter)',
};

const labelStyle = {
  display: 'block',
  marginBottom: 'var(--space-1)',
  fontSize: 'var(--text-sm)',
  fontWeight: 'var(--weight-semibold)',
  color: 'var(--color-ink-muted)',
};

const errStyle = {
  marginTop: 'var(--space-1)',
  color: 'var(--color-danger)',
  fontSize: 'var(--text-xs)',
};

const sectionHeadingStyle = {
  color: 'var(--color-brand)',
  fontWeight: 'var(--weight-black)',
  fontSize: 'var(--text-md)',
  margin: '0 0 var(--space-4)',
};

const cardStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-line)',
  borderRadius: 'var(--radius-card)',
  padding: 'var(--space-5)',
};

const fieldStyle = (err) => ({
  width: '100%',
  padding: '0.6rem 0.8rem',
  border: '1px solid ' + (err ? 'var(--color-danger)' : 'var(--color-line)'),
  borderRadius: 'var(--radius-input)',
  fontFamily: 'var(--font-sans)',
  fontSize: 'var(--text-base)',
  background: 'var(--color-surface)',
  color: 'var(--color-ink)',
});

// Stable module-scope wrapper: keeps input identity constant across renders so
// controlled fields never lose focus while typing.
function FieldShell({ label, required, error, children }) {
  return (
    <div style={{ marginBottom: 'var(--space-4)' }}>
      <label style={labelStyle}>
        {label}
        {required && <span style={{ color: 'var(--color-danger)' }}> *</span>}
      </label>
      {children}
      {error && <div style={errStyle}>{error}</div>}
    </div>
  );
}

const COUNTRIES = [
  'France', 'Allemagne', 'Espagne', 'Italie', 'Pays-Bas',
  'Belgique', 'Portugal', 'Autriche', 'Pologne',
];

const PAYMENT_OPTIONS = [
  { value: 'bank', label: 'Virement bancaire (facture pro-forma)' },
  { value: 'net30', label: 'Conditions net-30 (comptes approuvés uniquement)' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  company: '',
  vat: '',
  contact: '',
  email: '',
  phone: '',
  address1: '',
  address2: '',
  city: '',
  postal: '',
  country: '',
  paymentMethod: '',
  po: '',
  notes: '',
};

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const { navigate } = useRouter();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);
  const [snapshot, setSnapshot] = useState({ contact: '', subtotal: 0, orderRef: '' });

  const set = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.company.trim()) e.company = 'Le nom de la société est requis.';
    if (!form.vat.trim()) e.vat = 'Le N° de TVA / registre du commerce est requis.';
    if (!form.contact.trim()) e.contact = 'Le nom du contact est requis.';
    if (!form.email.trim()) e.email = "L'e-mail est requis.";
    else if (!EMAIL_RE.test(form.email.trim())) e.email = 'Veuillez saisir un e-mail valide.';
    if (!form.phone.trim()) e.phone = 'Le téléphone est requis.';
    if (!form.address1.trim()) e.address1 = "La ligne d'adresse 1 est requise.";
    if (!form.city.trim()) e.city = 'La ville est requise.';
    if (!form.postal.trim()) e.postal = 'Le code postal est requis.';
    if (!form.country) e.country = 'Veuillez sélectionner un pays.';
    if (!form.paymentMethod) e.paymentMethod = 'Veuillez choisir un mode de paiement.';
    return e;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    const orderRef = 'GV-' + String(Date.now()).slice(-6);
    setSnapshot({ contact: form.contact.trim(), subtotal, orderRef });
    clear();
    setPlaced(true);
  };

  // Success — snapshot taken before the cart was cleared.
  if (placed) {
    return (
      <div style={PAGE}>
        <div
          style={{
            maxWidth: '560px',
            margin: '0 auto',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-line)',
            borderRadius: 'var(--radius-modal)',
            padding: 'var(--space-7)',
            textAlign: 'center',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: '84px',
              height: '84px',
              margin: '0 auto var(--space-4)',
              borderRadius: 'var(--radius-card)',
              background: 'var(--color-brand-wash)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'var(--text-2xl)',
            }}
          >
            🌿
          </div>
          <h2
            style={{
              fontSize: 'var(--text-2xl)',
              fontWeight: 'var(--weight-black)',
              color: 'var(--color-brand)',
              margin: '0 0 var(--space-3)',
            }}
          >
            Demande de devis reçue
          </h2>
          <p style={{ color: 'var(--color-ink-muted)', margin: '0 auto var(--space-5)', maxWidth: '48ch' }}>
            Merci {snapshot.contact}. Notre équipe confirmera la disponibilité, les tarifs dégressifs et la livraison prochainement — aucune carte requise.
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'var(--space-3)',
              marginBottom: 'var(--space-6)',
            }}
          >
            <Badge tone="stock-in">Ref {snapshot.orderRef}</Badge>
            <div
              style={{
                fontFeatureSettings: 'var(--font-tnum)',
                fontWeight: 'var(--weight-bold)',
                color: 'var(--color-ink)',
              }}
            >
              Estimatif {euro(snapshot.subtotal)}
            </div>
          </div>
          <Button variant="primary" onClick={() => navigate('/shop')}>
            Retour à la boutique
          </Button>
        </div>
      </div>
    );
  }

  // Empty quote and nothing just placed.
  if (items.length === 0) {
    return (
      <div style={PAGE}>
        <EmptyState
          glyph="🛒"
          title="Votre panier est vide"
          action={
            <Button variant="secondary" onClick={() => navigate('/shop')}>
              Retour à la boutique
            </Button>
          }
        >
          Ajoutez des lots à votre devis avant de le finaliser.
        </EmptyState>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div style={PAGE}>
      <SectionHead
        title="Finaliser le devis"
        intro="Les commandes professionnelles sont confirmées par notre équipe — aucune carte débitée maintenant."
        style={{ marginBottom: 'var(--space-6)' }}
      />

      <div className="gv-checkout-layout">
        {/* LEFT — order form */}
        <form onSubmit={onSubmit} noValidate style={cardStyle}>
          {hasErrors && (
            <Alert style={{ maxWidth: '100%', marginBottom: 'var(--space-5)' }}>
              Veuillez corriger les champs mis en évidence.
            </Alert>
          )}

          {/* 1. Business details */}
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h3 style={sectionHeadingStyle}>Informations société</h3>
            <div className="gv-form-2col">
              <FieldShell label="Société" required error={errors.company}>
                <input
                  type="text"
                  value={form.company}
                  onChange={set('company')}
                  placeholder="Green Leaf Trading SARL"
                  style={fieldStyle(errors.company)}
                />
              </FieldShell>
              <FieldShell label="N° de TVA / registre du commerce" required error={errors.vat}>
                <input
                  type="text"
                  value={form.vat}
                  onChange={set('vat')}
                  placeholder="FR12345678901"
                  style={fieldStyle(errors.vat)}
                />
              </FieldShell>
            </div>
            <FieldShell label="Nom du contact" required error={errors.contact}>
              <input
                type="text"
                value={form.contact}
                onChange={set('contact')}
                placeholder="Marc Bernard"
                style={fieldStyle(errors.contact)}
              />
            </FieldShell>
            <div className="gv-form-2col">
              <FieldShell label="E-mail" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="orders@greenleaf.fr"
                  style={fieldStyle(errors.email)}
                />
              </FieldShell>
              <FieldShell label="Téléphone" required error={errors.phone}>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  placeholder="+33 6 12 34 56 78"
                  style={fieldStyle(errors.phone)}
                />
              </FieldShell>
            </div>
          </div>

          {/* 2. Delivery address */}
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h3 style={sectionHeadingStyle}>Adresse de livraison</h3>
            <FieldShell label="Adresse ligne 1" required error={errors.address1}>
              <input
                type="text"
                value={form.address1}
                onChange={set('address1')}
                placeholder="12 Rue du Commerce"
                style={fieldStyle(errors.address1)}
              />
            </FieldShell>
            <FieldShell label="Adresse ligne 2 (optionnelle)">
              <input
                type="text"
                value={form.address2}
                onChange={set('address2')}
                placeholder="Entrepôt B, Unité 4"
                style={fieldStyle(false)}
              />
            </FieldShell>
            <div className="gv-form-2col">
              <FieldShell label="Ville" required error={errors.city}>
                <input
                  type="text"
                  value={form.city}
                  onChange={set('city')}
                  placeholder="Lyon"
                  style={fieldStyle(errors.city)}
                />
              </FieldShell>
              <FieldShell label="Code postal" required error={errors.postal}>
                <input
                  type="text"
                  value={form.postal}
                  onChange={set('postal')}
                  placeholder="69002"
                  style={fieldStyle(errors.postal)}
                />
              </FieldShell>
            </div>
            <FieldShell label="Pays" required error={errors.country}>
              <select value={form.country} onChange={set('country')} style={fieldStyle(errors.country)}>
                <option value="" disabled>
                  Sélectionner un pays
                </option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </FieldShell>
          </div>

          {/* 3. Payment terms */}
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h3 style={sectionHeadingStyle}>Conditions de paiement</h3>
            <div style={{ marginBottom: 'var(--space-4)' }}>
              {PAYMENT_OPTIONS.map((opt) => {
                const selected = form.paymentMethod === opt.value;
                return (
                  <label
                    key={opt.value}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-3)',
                      padding: 'var(--space-3) var(--space-4)',
                      border:
                        '1px solid ' +
                        (selected
                          ? 'var(--color-brand)'
                          : errors.paymentMethod
                          ? 'var(--color-danger)'
                          : 'var(--color-line)'),
                      background: selected ? 'var(--color-brand-wash)' : 'var(--color-surface)',
                      borderRadius: 'var(--radius-input)',
                      cursor: 'pointer',
                      marginBottom: 'var(--space-2)',
                      fontSize: 'var(--text-base)',
                      fontWeight: 'var(--weight-semibold)',
                      color: 'var(--color-ink)',
                    }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.value}
                      checked={selected}
                      onChange={() => setForm((f) => ({ ...f, paymentMethod: opt.value }))}
                      style={{ accentColor: 'var(--color-brand)' }}
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
              {errors.paymentMethod && <div style={errStyle}>{errors.paymentMethod}</div>}
            </div>
            <FieldShell label="N° de bon de commande (optionnel)">
              <input
                type="text"
                value={form.po}
                onChange={set('po')}
                placeholder="PO-2026-0042"
                style={fieldStyle(false)}
              />
            </FieldShell>
          </div>

          {/* 4. Order notes */}
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h3 style={sectionHeadingStyle}>Notes de commande (optionnelles)</h3>
            <FieldShell label="Informations complémentaires ?">
              <textarea
                rows={3}
                value={form.notes}
                onChange={set('notes')}
                placeholder="Créneau de livraison préféré, notes d'emballage, envois fractionnés…"
                style={{ ...fieldStyle(false), resize: 'vertical' }}
              />
            </FieldShell>
          </div>

          <Button variant="primary" size="lg" type="submit" style={{ width: '100%' }}>
            Envoyer la demande de devis
          </Button>
        </form>

        {/* RIGHT — order summary */}
        <aside
          style={{
            ...cardStyle,
            position: 'sticky',
            top: 'var(--space-6)',
          }}
        >
          <h3 style={{ ...sectionHeadingStyle, marginBottom: 'var(--space-4)' }}>Récapitulatif</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {items.map((it) => (
              <div
                key={it.slug}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 'var(--space-3)',
                  fontSize: 'var(--text-sm)',
                }}
              >
                <span style={{ color: 'var(--color-ink-muted)' }}>
                  {it.name} · {it.qty} kg
                </span>
                <span
                  style={{
                    fontFeatureSettings: 'var(--font-tnum)',
                    fontWeight: 'var(--weight-semibold)',
                    color: 'var(--color-ink)',
                  }}
                >
                  {euro(it.qty * it.unit)}
                </span>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--color-line)', margin: 'var(--space-4) 0' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontWeight: 'var(--weight-bold)', color: 'var(--color-ink)' }}>Sous-total</span>
            <span
              style={{
                fontFeatureSettings: 'var(--font-tnum)',
                fontWeight: 'var(--weight-black)',
                fontSize: 'var(--text-lg)',
                color: 'var(--color-brand)',
              }}
            >
              {euro(subtotal)}
            </span>
          </div>
          <p style={{ margin: 'var(--space-2) 0 0', color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)' }}>
            TVA calculée sur la facture
          </p>
          <p style={{ margin: 'var(--space-4) 0 0', color: 'var(--color-ink-faint)', fontSize: 'var(--text-xs)' }}>
            Aucune carte débitée. Virement bancaire ou conditions nettes agréées.
          </p>
        </aside>
      </div>
    </div>
  );
}
