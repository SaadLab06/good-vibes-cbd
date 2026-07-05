import React, { useState } from 'react';
import { WhatsappLogo, EnvelopeSimple, Phone } from '@phosphor-icons/react';
import { Button } from '../components.jsx';

const FIELD_BASE = {
  display: 'block',
  width: '100%',
  padding: '0.65rem 0.9rem',
  fontFamily: 'var(--font-sans)',
  fontSize: 'var(--text-sm)',
  color: 'var(--color-ink)',
  background: 'var(--color-surface)',
  border: '1px solid var(--color-line)',
  borderRadius: 'var(--radius-input)',
  outline: 'none',
  boxSizing: 'border-box',
  lineHeight: 'var(--leading-normal)',
  transition: 'border-color 150ms ease, box-shadow 150ms ease',
};

const FOCUS_EXTRA = {
  borderColor: 'var(--color-brand)',
  boxShadow: 'var(--focus-ring)',
};

const ERROR_EXTRA = {
  borderColor: 'var(--color-sale-coral)',
};

const LABEL = {
  display: 'block',
  fontFamily: 'var(--font-sans)',
  fontSize: 'var(--text-sm)',
  fontWeight: 'var(--weight-semibold)',
  color: 'var(--color-ink)',
  marginBottom: 'var(--space-2)',
};

const CONTACTS = [
  {
    Icon: WhatsappLogo,
    label: 'WhatsApp',
    value: '+33 6 00 00 00 00',
    href: 'https://wa.me/33600000000',
    external: true,
  },
  {
    Icon: EnvelopeSimple,
    label: 'E-mail',
    value: 'pro@goodvibes.eu',
    href: 'mailto:pro@goodvibes.eu',
    external: false,
  },
  {
    Icon: Phone,
    label: 'Téléphone',
    value: '+33 1 23 45 67 89',
    href: 'tel:+33123456789',
    external: false,
  },
];

function FieldWrap({ label, optional, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      <label style={LABEL}>
        {label}
        {optional && (
          <span
            style={{
              fontWeight: 'var(--weight-regular)',
              color: 'var(--color-ink-muted)',
              marginLeft: 'var(--space-2)',
              fontSize: 'var(--text-xs)',
            }}
          >
            (facultatif)
          </span>
        )}
      </label>
      {children}
      {error && (
        <span
          role="alert"
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-sale-coral-ink)',
            fontFamily: 'var(--font-sans)',
            lineHeight: 'var(--leading-snug)',
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    societe: '',
    nom: '',
    email: '',
    tel: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.societe.trim()) errs.societe = 'Veuillez renseigner le nom de votre société.';
    if (!form.nom.trim()) errs.nom = 'Veuillez renseigner votre nom.';
    if (!form.email.trim()) {
      errs.email = 'Veuillez renseigner votre adresse e-mail.';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = "Format d'e-mail invalide.";
    }
    if (!form.message.trim()) errs.message = 'Veuillez écrire votre message.';
    return errs;
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const fieldStyle = (key) => ({
    ...FIELD_BASE,
    ...(focused === key ? FOCUS_EXTRA : {}),
    ...(errors[key] ? ERROR_EXTRA : {}),
  });

  const fieldHandlers = (key) => ({
    onFocus: () => setFocused(key),
    onBlur: () => setFocused(null),
    value: form[key],
    onChange: set(key),
  });

  return (
    <>
      <style>{`
        .gvc-cols {
          display: grid;
          grid-template-columns: 1fr 0.72fr;
          gap: clamp(2.5rem, 5vw, 5rem);
          align-items: start;
        }
        @media (max-width: 800px) {
          .gvc-cols { grid-template-columns: 1fr; }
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
            }}
          >
            Contactez-nous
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
            Une question sur un lot, un COA ou un volume ? Réponse en direct du lundi au vendredi.
          </p>
        </header>

        <section className="gvc-cols">
          {/* LEFT: Form */}
          <div>
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                style={{
                  padding: 'var(--space-6)',
                  background: 'var(--color-brand-wash)',
                  border: '1px solid var(--color-brand-soft)',
                  borderRadius: 'var(--radius-card)',
                }}
              >
                <strong
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: 'var(--text-lg)',
                    color: 'var(--color-brand)',
                    marginBottom: 'var(--space-2)',
                    lineHeight: 'var(--leading-tight)',
                  }}
                >
                  Message envoyé.
                </strong>
                <p
                  style={{
                    color: 'var(--color-ink)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-md)',
                    lineHeight: 'var(--leading-normal)',
                    margin: 0,
                  }}
                >
                  Merci, nous revenons vers vous sous 24 h.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
              >
                <FieldWrap label="Société" error={errors.societe}>
                  <input
                    type="text"
                    autoComplete="organization"
                    placeholder="Nom de votre société"
                    style={fieldStyle('societe')}
                    {...fieldHandlers('societe')}
                  />
                </FieldWrap>

                <FieldWrap label="Nom" error={errors.nom}>
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Prénom et nom"
                    style={fieldStyle('nom')}
                    {...fieldHandlers('nom')}
                  />
                </FieldWrap>

                <FieldWrap label="E-mail" error={errors.email}>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="pro@votre-societe.fr"
                    style={fieldStyle('email')}
                    {...fieldHandlers('email')}
                  />
                </FieldWrap>

                <FieldWrap label="Téléphone" optional error={errors.tel}>
                  <input
                    type="tel"
                    autoComplete="tel"
                    placeholder="+33 6 00 00 00 00"
                    style={fieldStyle('tel')}
                    {...fieldHandlers('tel')}
                  />
                </FieldWrap>

                <FieldWrap label="Message" error={errors.message}>
                  <textarea
                    rows={5}
                    placeholder="Précisez votre besoin : lot, volume, origine, questions sur un COA..."
                    style={{
                      ...fieldStyle('message'),
                      resize: 'vertical',
                      minHeight: '8rem',
                    }}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    value={form.message}
                    onChange={set('message')}
                  />
                </FieldWrap>

                <div>
                  <Button variant="primary" onClick={handleSubmit}>
                    Envoyer la demande
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: Contact methods */}
          <aside>
            <div
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-line)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-5)',
              }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-lg)',
                  fontWeight: 500,
                  color: 'var(--color-brand)',
                  lineHeight: 'var(--leading-tight)',
                  margin: '0 0 var(--space-5)',
                }}
              >
                Nous joindre directement
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {CONTACTS.map(({ Icon, label, value, href, external }, i) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-4)',
                      padding: 'var(--space-4) 0',
                      borderTop: i === 0 ? 'none' : '1px solid var(--color-line)',
                      textDecoration: 'none',
                      color: 'var(--color-ink)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        width: '2.5rem',
                        height: '2.5rem',
                        borderRadius: 'var(--radius-pill)',
                        background: 'var(--color-brand-wash)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={20} weight="duotone" color="var(--color-brand)" />
                    </span>
                    <span style={{ lineHeight: 1.3, minWidth: 0 }}>
                      <span
                        style={{
                          display: 'block',
                          fontSize: 'var(--text-xs)',
                          color: 'var(--color-ink-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          marginBottom: '2px',
                          fontFamily: 'var(--font-sans)',
                        }}
                      >
                        {label}
                      </span>
                      <strong
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: 'var(--text-md)',
                          fontFeatureSettings: 'var(--font-tnum)',
                          fontWeight: 'var(--weight-bold)',
                          color: 'var(--color-ink)',
                        }}
                      >
                        {value}
                      </strong>
                    </span>
                  </a>
                ))}
              </div>

              <p
                style={{
                  marginTop: 'var(--space-4)',
                  paddingTop: 'var(--space-4)',
                  borderTop: '1px solid var(--color-line)',
                  color: 'var(--color-ink-muted)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'var(--text-xs)',
                  lineHeight: 'var(--leading-normal)',
                  margin: 'var(--space-4) 0 0',
                }}
              >
                Réservé aux acheteurs professionnels. Prix de gros HT.
              </p>
            </div>
          </aside>
        </section>
      </div>
    </>
  );
}
