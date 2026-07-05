import React, { useState, useMemo, useEffect, useRef } from 'react';
import { SquaresFour, Rows, Heart, MagnifyingGlass } from '@phosphor-icons/react';
import { LOTS, CATEGORIES, HERO_IMG, catCount } from '../data.js';
import { useCart } from '../cart.jsx';
import { useRouter, Link } from '../router.jsx';
import { Switch, EmptyState, Button } from '../components.jsx';

// Combobox search: filters the grid AND surfaces quick-jump lot suggestions.
function SearchCombobox({ lots, query, setQuery, navigate }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef(null);
  const needle = query.trim().toLowerCase();
  const matches = needle
    ? lots.filter((l) => `${l.name} ${l.tagline} ${l.category}`.toLowerCase().includes(needle)).slice(0, 6)
    : [];

  useEffect(() => {
    const onDoc = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const go = (lot) => { setOpen(false); navigate(`/lot/${lot.slug}`); };
  const onKey = (e) => {
    if (!open || !matches.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(matches.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); go(matches[active]); }
    else if (e.key === 'Escape') { setOpen(false); }
  };

  return (
    <div ref={boxRef} className="gv-combobox">
      <span className="gv-combobox-icon" aria-hidden="true"><MagnifyingGlass size={18} weight="bold" /></span>
      <input
        className="gv-combobox-input"
        type="text"
        placeholder="Rechercher un lot…"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKey}
        role="combobox"
        aria-expanded={open && matches.length > 0}
        aria-controls="gv-combobox-list"
        aria-autocomplete="list"
      />
      {open && matches.length > 0 && (
        <ul id="gv-combobox-list" className="gv-combobox-list" role="listbox">
          {matches.map((lot, i) => (
            <li
              key={lot.slug}
              role="option"
              aria-selected={i === active}
              className={`gv-combobox-opt${i === active ? ' active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => { e.preventDefault(); go(lot); }}
            >
              <img src={lot.img} alt="" className="gv-combobox-thumb" loading="lazy" />
              <span style={{ minWidth: 0 }}>
                <span className="gv-combobox-name">{lot.name}</span>
                <span className="gv-combobox-meta">{lot.category} · {lot.price}/kg</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Derived price bounds — module-level so they're stable across renders.
const PRICE_MIN = Math.min(...LOTS.map((l) => l.unit));
const PRICE_MAX = Math.max(...LOTS.map((l) => l.unit));

// ── Stock badge ───────────────────────────────────────────────────────────────
function StockBadge({ stock, isNew }) {
  const base = {
    display: 'inline-flex', alignItems: 'center',
    padding: '0.22rem 0.6rem', borderRadius: 'var(--radius-pill)',
    fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', lineHeight: 1,
    whiteSpace: 'nowrap',
  };
  if (stock === 'sale')
    return <span style={{ ...base, background: 'var(--coral-500)', color: '#fff' }}>Promo</span>;
  if (stock === 'low')
    return <span style={{ ...base, background: 'var(--gold-300)', color: 'var(--gold-700)' }}>Stock faible</span>;
  if (isNew)
    return <span style={{ ...base, background: 'var(--color-brand)', color: '#fff' }}>Nouveau</span>;
  return null;
}

// ── Local filter chip ─────────────────────────────────────────────────────────
function FilterChip({ selected, children, count, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`gv-filter-chip${selected ? ' gv-filter-chip--on' : ''}`}
      aria-pressed={selected}
    >
      {children}
      {count != null && <span className="gv-filter-chip-count">{count}</span>}
    </button>
  );
}

// ── Shared sidebar label style ────────────────────────────────────────────────
const railLabel = {
  display: 'block', marginBottom: 'var(--space-3)',
  fontSize: '0.7rem', fontWeight: 'var(--weight-black)',
  color: 'var(--color-brand)', textTransform: 'uppercase', letterSpacing: '0.1em',
};

// ── Grid card ─────────────────────────────────────────────────────────────────
function ShopCard({ lot, saved, isNew, onToggleSave, onDetails, onAdd }) {
  return (
    <article className="gv-sc" onClick={onDetails}>
      <div className="gv-sc-img-wrap">
        <img
          src={lot.img}
          alt={`${lot.name} — fleur CBD`}
          loading="lazy"
          className="gv-sc-img"
        />
        <div className="gv-sc-badge">
          <StockBadge stock={lot.stock} isNew={isNew} />
        </div>
        <button
          className="gv-sc-heart"
          onClick={(e) => { e.stopPropagation(); onToggleSave(); }}
          aria-label={saved ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          style={{ color: saved ? 'var(--coral-500)' : 'var(--color-ink-muted)' }}
        >
          <Heart size={17} weight={saved ? 'fill' : 'regular'} aria-hidden="true" />
        </button>
      </div>
      <div className="gv-sc-body">
        <span className="gv-sc-cat">{lot.category}</span>
        <h3 className="gv-sc-name">{lot.name}</h3>
        <div className="gv-sc-price-row">
          <span className="gv-sc-price">
            {lot.price}<span className="gv-sc-unit">&nbsp;/kg</span>
          </span>
          {lot.wasPrice && lot.offer && (
            <span className="gv-sc-was">{lot.wasPrice}</span>
          )}
          {lot.offer && (
            <span className="gv-sc-offer">{lot.offer}</span>
          )}
        </div>
        {lot.tierHint && <p className="gv-sc-hint">{lot.tierHint}</p>}
        <button
          className="gv-sc-btn"
          onClick={(e) => { e.stopPropagation(); onAdd(); }}
          aria-label={`Commander ${lot.name}`}
        >
          Commander
        </button>
      </div>
    </article>
  );
}

// ── List card ─────────────────────────────────────────────────────────────────
function ShopCardList({ lot, saved, isNew, onToggleSave, onDetails, onAdd }) {
  return (
    <article className="gv-sl" onClick={onDetails}>
      <div className="gv-sl-img">
        <img
          src={lot.img}
          alt={`${lot.name} — fleur CBD`}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div style={{ position: 'absolute', top: '0.6rem', left: '0.6rem' }}>
          <StockBadge stock={lot.stock} isNew={isNew} />
        </div>
      </div>
      <div className="gv-sl-body">
        <div className="gv-sl-top">
          <div style={{ minWidth: 0 }}>
            <span className="gv-sc-cat">{lot.category}</span>
            <h3 className="gv-sc-name" style={{ marginTop: 'var(--space-1)' }}>{lot.name}</h3>
            <p className="gv-sl-tagline">{lot.tagline}</p>
          </div>
          <button
            className="gv-sl-heart"
            onClick={(e) => { e.stopPropagation(); onToggleSave(); }}
            aria-label={saved ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            style={{ color: saved ? 'var(--coral-500)' : 'var(--color-ink-muted)' }}
          >
            <Heart size={17} weight={saved ? 'fill' : 'regular'} aria-hidden="true" />
          </button>
        </div>
        <div className="gv-sl-bottom">
          <div>
            <div className="gv-sc-price-row">
              <span className="gv-sc-price">
                {lot.price}<span className="gv-sc-unit">&nbsp;/kg</span>
              </span>
              {lot.wasPrice && lot.offer && (
                <span className="gv-sc-was">{lot.wasPrice}</span>
              )}
              {lot.offer && (
                <span className="gv-sc-offer">{lot.offer}</span>
              )}
            </div>
            {lot.tierHint && (
              <p className="gv-sc-hint" style={{ marginTop: 'var(--space-1)' }}>{lot.tierHint}</p>
            )}
          </div>
          <button
            className="gv-sc-btn gv-sc-btn--compact"
            onClick={(e) => { e.stopPropagation(); onAdd(); }}
            aria-label={`Commander ${lot.name}`}
          >
            Commander
          </button>
        </div>
      </div>
    </article>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Shop() {
  const { navigate, search } = useRouter();
  const { add } = useCart();

  const paramCat = new URLSearchParams(search).get('cat');
  const [cat, setCat] = useState(CATEGORIES.includes(paramCat) ? paramCat : 'All');
  const [hideSale, setHideSale] = useState(false);
  const [sort, setSort] = useState('featured');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(() => new Set());
  const [viewMode, setViewMode] = useState('grid');
  const [priceMin, setPriceMin] = useState(PRICE_MIN);
  const [priceMax, setPriceMax] = useState(PRICE_MAX);

  // Sync category from URL params (e.g. /shop?cat=Indoor links).
  useEffect(() => {
    const c = new URLSearchParams(search).get('cat');
    setCat(CATEGORIES.includes(c) ? c : 'All');
  }, [search]);

  const toggleSave = (slug) =>
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const out = LOTS.filter((lot) => {
      if (cat !== 'All' && lot.category !== cat) return false;
      if (hideSale && lot.stock === 'sale') return false;
      if (lot.unit < priceMin || lot.unit > priceMax) return false;
      if (needle) {
        const hay = `${lot.name} ${lot.tagline} ${lot.category}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
    const comparators = {
      'price-asc': (a, b) => a.unit - b.unit,
      'price-desc': (a, b) => b.unit - a.unit,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    return comparators[sort] ? [...out].sort(comparators[sort]) : out;
  }, [cat, hideSale, sort, query, priceMin, priceMax]);

  const resetFilters = () => {
    setCat('All');
    setHideSale(false);
    setQuery('');
    setPriceMin(PRICE_MIN);
    setPriceMax(PRICE_MAX);
  };

  const sortLabel = {
    featured: 'En vedette',
    'price-asc': 'Prix croissant',
    'price-desc': 'Prix décroissant',
    name: 'Nom A–Z',
  };

  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--space-gutter) var(--space-8)' }}>

      {/* ── Hero banner ── */}
      <div
        className="gv-shop-hero"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
        role="img"
        aria-label="Champ de fleurs CBD — catalogue Good Vibes"
      >
        <div className="gv-shop-hero-scrim" aria-hidden="true" />
        <div className="gv-shop-hero-copy">
          <h1 className="gv-shop-hero-title">
            Le&nbsp;catalogue,<br />au&nbsp;kilo.
          </h1>
          <p className="gv-shop-hero-sub">
            Fleurs CBD en gros&nbsp;· lots certifiés&nbsp;· livraison UE
          </p>
        </div>
      </div>

      {/* ── Breadcrumb + result count ── */}
      <nav className="gv-shop-breadcrumb" aria-label="Fil d'Ariane">
        <Link to="/" className="gv-breadcrumb-link">Accueil</Link>
        <span className="gv-breadcrumb-sep" aria-hidden="true">/</span>
        <span className="gv-breadcrumb-current">Boutique</span>
      </nav>
      <p className="gv-shop-tagline">
        <strong>{results.length}&nbsp;lot{results.length !== 1 ? 's' : ''}</strong>
        &nbsp;·&nbsp;au kilo
      </p>

      {/* ── Main layout (sidebar + content) ── */}
      <div className="gv-shop-layout">

        {/* ── Filter rail ── */}
        <aside className="gv-shop-rail" aria-label="Filtres du catalogue">

          <div className="gv-rail-section">
            <SearchCombobox lots={LOTS} query={query} setQuery={setQuery} navigate={navigate} />
          </div>

          <div className="gv-rail-section">
            <span style={railLabel}>Catégorie</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              <FilterChip selected={cat === 'All'} count={LOTS.length} onClick={() => setCat('All')}>
                Tous
              </FilterChip>
              {CATEGORIES.map((c) => (
                <FilterChip key={c} selected={cat === c} count={catCount(c)} onClick={() => setCat(c)}>
                  {c}
                </FilterChip>
              ))}
            </div>
          </div>

          <div className="gv-rail-section">
            <span style={railLabel}>Prix / kg</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div className="gv-range-row">
                <span className="gv-range-label">Min</span>
                <input
                  type="range"
                  min={PRICE_MIN}
                  max={PRICE_MAX}
                  value={priceMin}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (v <= priceMax) setPriceMin(v);
                  }}
                  className="gv-range-input"
                  aria-label="Prix minimum par kilo"
                />
                <span className="gv-range-val">€{priceMin}</span>
              </div>
              <div className="gv-range-row">
                <span className="gv-range-label">Max</span>
                <input
                  type="range"
                  min={PRICE_MIN}
                  max={PRICE_MAX}
                  value={priceMax}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (v >= priceMin) setPriceMax(v);
                  }}
                  className="gv-range-input"
                  aria-label="Prix maximum par kilo"
                />
                <span className="gv-range-val">€{priceMax}</span>
              </div>
            </div>
          </div>

          <div className="gv-rail-section">
            <Switch on={hideSale} onChange={() => setHideSale((v) => !v)}>
              Masquer les lots en promo
            </Switch>
          </div>

          <div className="gv-rail-section gv-rail-section--last">
            <span style={railLabel}>Trier</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Trier les lots"
              className="gv-shop-select"
            >
              <option value="featured">En vedette</option>
              <option value="price-asc">Prix : croissant</option>
              <option value="price-desc">Prix : décroissant</option>
              <option value="name">Nom A–Z</option>
            </select>
          </div>
        </aside>

        {/* ── Results pane ── */}
        <div>

          {/* Toolbar */}
          <div className="gv-shop-toolbar">
            <div className="gv-view-toggle" role="group" aria-label="Mode d'affichage">
              <button
                className={`gv-view-btn${viewMode === 'grid' ? ' gv-view-btn--on' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Vue grille"
                aria-pressed={viewMode === 'grid'}
              >
                <SquaresFour size={18} weight={viewMode === 'grid' ? 'fill' : 'regular'} aria-hidden="true" />
              </button>
              <button
                className={`gv-view-btn${viewMode === 'list' ? ' gv-view-btn--on' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="Vue liste"
                aria-pressed={viewMode === 'list'}
              >
                <Rows size={18} weight={viewMode === 'list' ? 'fill' : 'regular'} aria-hidden="true" />
              </button>
            </div>
            <span className="gv-toolbar-sort">
              Trier&nbsp;:&nbsp;<strong>{sortLabel[sort]}</strong>
            </span>
          </div>

          {/* Results grid / list / empty */}
          {results.length === 0 ? (
            <EmptyState
              glyph="🔍"
              title="Aucun lot ne correspond à vos filtres"
              action={
                <Button variant="secondary" onClick={resetFilters}>
                  Réinitialiser les filtres
                </Button>
              }
            >
              Essayez une autre catégorie ou réinitialisez la recherche — tous les lots disponibles sont au kilo.
            </EmptyState>
          ) : viewMode === 'grid' ? (
            <div className="gv-shop-grid">
              {results.map((lot, i) => (
                <ShopCard
                  key={lot.slug}
                  lot={lot}
                  isNew={i < 2}
                  saved={saved.has(lot.slug)}
                  onToggleSave={() => toggleSave(lot.slug)}
                  onDetails={() => navigate(`/lot/${lot.slug}`)}
                  onAdd={() => { add(lot); navigate('/cart'); }}
                />
              ))}
            </div>
          ) : (
            <div className="gv-shop-list">
              {results.map((lot, i) => (
                <ShopCardList
                  key={lot.slug}
                  lot={lot}
                  isNew={i < 2}
                  saved={saved.has(lot.slug)}
                  onToggleSave={() => toggleSave(lot.slug)}
                  onDetails={() => navigate(`/lot/${lot.slug}`)}
                  onAdd={() => { add(lot); navigate('/cart'); }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
