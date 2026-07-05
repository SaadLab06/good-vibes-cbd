import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// Minimal hash-based router — no dependency, and works on any static host
// (GitHub Pages, etc.) with zero server rewrites. One React tree stays mounted,
// so cart/quote state persists across navigation for free.
const RouterCtx = createContext(null);

function parseHash() {
  let h = window.location.hash.slice(1) || '/';
  if (!h.startsWith('/')) h = '/' + h;
  const qi = h.indexOf('?');
  return qi === -1 ? { path: h, search: '' } : { path: h.slice(0, qi), search: h.slice(qi) };
}

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState(parseHash);

  useEffect(() => {
    const onHash = () => setLoc(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((to) => {
    const target = to.startsWith('/') ? to : '/' + to;
    const cur = parseHash();
    if (target === cur.path + cur.search) return; // already here
    window.location.hash = target;
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, []);

  return <RouterCtx.Provider value={{ ...loc, navigate }}>{children}</RouterCtx.Provider>;
}

export const useRouter = () => useContext(RouterCtx);

export function Link({ to, children, style, className, onClick, ...rest }) {
  const { navigate } = useRouter();
  const href = '#' + (to.startsWith('/') ? to : '/' + to);
  return (
    <a
      href={href}
      className={className}
      style={style}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let browser open new tab
        e.preventDefault();
        onClick && onClick(e);
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
