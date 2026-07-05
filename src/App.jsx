import React, { useState } from 'react';
import { RouterProvider, useRouter } from './router.jsx';
import { CartProvider } from './cart.jsx';
import { SiteHeader, SiteFooter } from './chrome.jsx';
import { AgeGate, WhatsAppFloat } from './components.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Privacy from './pages/Privacy.jsx';
import Terms from './pages/Terms.jsx';

function CurrentPage() {
  const { path } = useRouter();
  if (path === '/' || path === '') return <Home />;
  if (path === '/shop') return <Shop />;
  if (path.startsWith('/lot/')) return <Product slug={decodeURIComponent(path.slice(5))} />;
  if (path === '/cart') return <Cart />;
  if (path === '/checkout') return <Checkout />;
  if (path === '/a-propos') return <About />;
  if (path === '/contact') return <Contact />;
  if (path === '/confidentialite') return <Privacy />;
  if (path === '/cgv') return <Terms />;
  return <Home />;
}

function Layout() {
  const { navigate } = useRouter();
  const [entered, setEntered] = useState(() => {
    try { return sessionStorage.getItem('gv_entered') === '1'; } catch { return false; }
  });

  if (!entered) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--color-bg-mint)', padding: 'var(--space-6)' }}>
        <AgeGate
          onConfirm={() => { try { sessionStorage.setItem('gv_entered', '1'); } catch { /* ignore */ } setEntered(true); }}
          onLeave={() => { window.location.href = 'https://www.google.com'; }}
        />
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteHeader />
      <div className="gv-page-glow" style={{ flex: 1 }}>
        <CurrentPage />
      </div>
      <SiteFooter />
      <WhatsAppFloat fixed onClick={() => navigate('/cart')} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <Layout />
      </CartProvider>
    </RouterProvider>
  );
}
