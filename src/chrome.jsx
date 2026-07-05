import React, { useState } from 'react';
import { Leaf, ShoppingBag, List, X, WhatsappLogo, InstagramLogo, EnvelopeSimple } from '@phosphor-icons/react';
import { Link, useRouter } from './router.jsx';
import { useCart } from './cart.jsx';
import { Button } from './components.jsx';

const NAV = [
  { label: 'Accueil', to: '/' },
  { label: 'Boutique', to: '/shop' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Contact', to: '/contact' },
];

const isActive = (path, to) => (to === '/' ? path === '/' : path.startsWith(to));

const logoTile = {
  width: '38px', height: '38px', borderRadius: 'var(--radius-btn)',
  background: 'var(--color-brand)', color: 'var(--color-ink-inverse)',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
};

// Premium circular emblem: deep-green gradient badge, inset gold ring, gold leaf.
function LogoMark({ size = 40 }) {
  return (
    <span aria-hidden="true" style={{
      display: 'inline-flex', width: size, height: size, borderRadius: '50%',
      alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(125% 125% at 30% 18%, var(--green-600), var(--green-900))',
      boxShadow: 'inset 0 0 0 1.5px var(--gold-500), var(--shadow-soft)',
      color: 'var(--gold-300)', flexShrink: 0,
    }}>
      <Leaf size={Math.round(size * 0.48)} weight="fill" />
    </span>
  );
}

const wordmark = {
  fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-lg)', letterSpacing: '-0.01em',
};

export function SiteHeader() {
  const { path, navigate } = useRouter();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 'var(--z-header)', background: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-line)', boxShadow: 'var(--shadow-soft)', fontFamily: 'var(--font-sans)',
    }}>
      <div className="gv-header-inner" style={{
        maxWidth: 'var(--container-max)', margin: '0 auto', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: 'var(--space-4)', padding: 'var(--space-3) var(--space-gutter)',
      }}>
        <Link to="/" onClick={() => setOpen(false)} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', textDecoration: 'none' }}>
          <LogoMark size={40} />
          <span style={{ ...wordmark, color: 'var(--color-brand)' }}>
            Good Vibes
          </span>
        </Link>

        <nav className="gv-nav-desktop">
          {NAV.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`gv-nav-link${isActive(path, l.to) ? ' active' : ''}`}
              aria-current={isActive(path, l.to) ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <Button variant="primary" quoteCount={count || null} onClick={() => { setOpen(false); navigate('/cart'); }}>
            <ShoppingBag size={18} weight="bold" />
            <span>Votre devis</span>
          </Button>
          <button
            type="button"
            className="gv-menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="gv-mobile-panel">
          {NAV.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`gv-mobile-link${isActive(path, l.to) ? ' active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

const SOCIAL_LINKS = [
  { href: 'https://wa.me/33600000000', label: 'WhatsApp', Icon: WhatsappLogo },
  { href: 'https://instagram.com',      label: 'Instagram', Icon: InstagramLogo },
  { href: 'mailto:pro@goodvibes.eu',    label: 'E-mail',    Icon: EnvelopeSimple },
];

const MAIN_LINKS = [
  { to: '/',          label: 'Accueil' },
  { to: '/shop',      label: 'Boutique' },
  { to: '/a-propos',  label: 'À propos' },
  { to: '/contact',   label: 'Contact' },
  { to: '/cart',      label: 'Votre devis' },
];

const LEGAL_LINKS = [
  { to: '/confidentialite', label: 'Confidentialité' },
  { to: '/cgv',             label: 'CGV' },
];

const socialBtn = {
  width: '40px', height: '40px', borderRadius: 'var(--radius-pill)',
  border: '1px solid var(--color-line)', background: 'var(--color-brand-wash)',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--color-brand)', textDecoration: 'none', flexShrink: 0,
};

export function SiteFooter() {
  return (
    <footer style={{
      borderTop: '1px solid var(--color-line)',
      padding: 'var(--space-7) var(--space-gutter) var(--space-6)',
      fontFamily: 'var(--font-sans)',
      background: 'var(--color-surface)',
    }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>

        {/* Top row: brand mark + social buttons */}
        <div className="gv-footer-top">
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', textDecoration: 'none' }}>
            <LogoMark size={38} />
            <span style={{ ...wordmark, color: 'var(--color-brand)' }}>
              Good Vibes
            </span>
          </Link>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" style={socialBtn}>
                <Icon size={18} weight="bold" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid var(--color-line)', margin: 'var(--space-5) 0' }} aria-hidden="true" />

        {/* Bottom row: copyright left, links right */}
        <div className="gv-footer-bottom">
          <div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink)', margin: 0, fontWeight: 'var(--weight-semibold)' }}>
              © 2026 Good Vibes
            </p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', margin: 'var(--space-1) 0 0' }}>
              Réservé aux professionnels · 18+ · Prix de gros HT
            </p>
          </div>

          <div className="gv-footer-links">
            <div className="gv-footer-main-links">
              {MAIN_LINKS.map(({ to, label }) => (
                <Link key={to} to={to} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink)', textDecoration: 'none', fontWeight: 'var(--weight-semibold)' }}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="gv-footer-legal-links">
              {LEGAL_LINKS.map((l) => (
                <Link key={l.to} to={l.to} style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
