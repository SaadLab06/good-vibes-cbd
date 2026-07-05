import React from 'react';
// Auto-homed from Claude Design export (_ds_bundle.js). Primitives kept as-is; edit App.jsx for page logic.
const _extends = Object.assign;
// components/commerce/TierTable.jsx

/**
 * Per-kg volume tier table. Tabular figures throughout; the active row (the
 * tier matching the current quantity) is highlighted in brand wash with a
 * bright-green left rule. "You save" values render in gold ink.
 */
function TierTable({
  tiers = [],
  activeIndex = -1,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("table", _extends({
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontFamily: "var(--font-sans)",
      fontFeatureSettings: "var(--font-tnum)",
      fontSize: "var(--text-sm)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ["Quantité", "Prix / kg", "Remise"].map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      textAlign: i === 2 ? "right" : "left",
      fontSize: "var(--text-xs)",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      color: "var(--color-ink-faint)",
      padding: "var(--space-2)",
      borderBottom: "1px solid var(--color-line)",
      fontWeight: "var(--weight-bold)"
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, tiers.map((t, i) => {
    const active = i === activeIndex;
    const cell = {
      padding: "var(--space-2)",
      borderBottom: "1px solid var(--color-line)",
      background: active ? "var(--color-brand-wash)" : "transparent",
      fontWeight: active ? "var(--weight-bold)" : "var(--weight-regular)",
      color: active ? "var(--color-brand)" : "var(--color-ink)"
    };
    return /*#__PURE__*/React.createElement("tr", {
      key: i
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        ...cell,
        borderLeft: active ? "3px solid var(--color-brand-strong)" : "none"
      }
    }, t.qty), /*#__PURE__*/React.createElement("td", {
      style: cell
    }, t.price), /*#__PURE__*/React.createElement("td", {
      style: {
        ...cell,
        textAlign: "right",
        color: t.save && t.save !== "—" ? "var(--color-accent-gold-ink)" : cell.color,
        fontWeight: t.save && t.save !== "—" ? "var(--weight-bold)" : cell.fontWeight
      }
    }, t.save || "—"));
  })));
}



// components/feedback/Alert.jsx

/**
 * Coral alert strip — reserved for genuine warnings (quote holds, sell-outs).
 * Coral is never decorative.
 */
function Alert({
  icon = "⚠",
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: "var(--space-3)",
      background: "var(--color-sale-coral-soft)",
      color: "var(--color-sale-coral-ink)",
      borderRadius: "var(--radius-btn)",
      padding: "var(--space-3) var(--space-4)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      maxWidth: "480px",
      ...style
    },
    role: "alert"
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, icon), /*#__PURE__*/React.createElement("span", null, children));
}



// components/feedback/Badge.jsx

/**
 * Small status pill. Tones cover every labelled chip in the catalogue:
 * category, in/low stock, gold "save X%" offer, coral sale flag (SALE ONLY),
 * and the neutral attribute chip. Coral is reserved for `sale`.
 */
function Badge({
  tone = "neutral",
  uppercase = false,
  children,
  style,
  ...rest
}) {
  const tones = {
    category: {
      background: "var(--color-surface)",
      color: "var(--color-brand)"
    },
    "stock-in": {
      background: "var(--color-success-soft)",
      color: "var(--color-brand)"
    },
    "stock-low": {
      background: "var(--color-accent-gold-soft)",
      color: "var(--color-accent-gold-ink)"
    },
    offer: {
      background: "var(--color-accent-gold-soft)",
      color: "var(--color-accent-gold-ink)"
    },
    sale: {
      background: "var(--color-sale-coral)",
      color: "var(--color-ink-inverse)"
    },
    attr: {
      background: "var(--color-brand-wash)",
      color: "var(--color-brand)"
    },
    neutral: {
      background: "var(--color-brand-soft)",
      color: "var(--color-brand)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "0.25rem 0.7rem",
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-xs)",
      fontWeight: tone === "sale" || tone === "offer" ? "var(--weight-black)" : "var(--weight-bold)",
      textTransform: uppercase ? "uppercase" : "none",
      letterSpacing: uppercase ? "0.05em" : "normal",
      lineHeight: 1.2,
      ...tones[tone],
      ...style
    }
  }, rest), children);
}



// components/feedback/EmptyState.jsx

/**
 * Empty state for catalogue grids / drawers. Brand-wash glyph tile, headline,
 * supporting line, optional action slot.
 */
function EmptyState({
  glyph = "🔍",
  title,
  children,
  action,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: "center",
      padding: "var(--space-6)",
      color: "var(--color-ink-muted)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "56px",
      height: "56px",
      margin: "0 auto var(--space-3)",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-brand-wash)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "var(--text-lg)",
      color: "var(--color-brand)"
    }
  }, glyph), title && /*#__PURE__*/React.createElement("b", {
    style: {
      display: "block",
      color: "var(--color-ink)",
      marginBottom: "var(--space-1)"
    }
  }, title), children, action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-4)"
    }
  }, action));
}



// components/forms/Button.jsx

/**
 * Good Vibes button. Forest-green primary is the workhorse CTA; secondary is
 * the outlined "View COA / Download" action; whatsapp is the green hand-off;
 * quiet is tertiary. Coral is never a button colour.
 */
function Button({
  variant = "primary",
  size = "md",
  pill = true,
  circle = false,
  quoteCount = null,
  disabled = false,
  as = "button",
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    padding: circle ? 0 : size === "lg" ? "0.95rem 2rem" : "0.7rem 1.5rem",
    borderRadius: pill || circle ? "var(--radius-pill)" : "var(--radius-btn)",
    border: "1px solid transparent",
    fontFamily: "var(--font-sans)",
    fontWeight: "var(--weight-bold)",
    fontSize: size === "lg" ? "var(--text-md)" : "var(--text-sm)",
    lineHeight: 1,
    textDecoration: "none",
    cursor: disabled ? "default" : "pointer",
    opacity: disabled ? 0.45 : 1,
    pointerEvents: disabled ? "none" : "auto",
    transition: "background var(--motion-base) var(--ease-out), color var(--motion-base) var(--ease-out), transform var(--motion-base) var(--ease-out), box-shadow var(--motion-base) var(--ease-out)",
    position: quoteCount != null ? "relative" : undefined,
    transform: !disabled && hover ? "translateY(-2px)" : "none",
    boxShadow: !disabled && hover ? "var(--shadow-lift)" : "none",
    ...(circle ? {
      width: "3rem",
      height: "3rem",
      fontSize: "var(--text-md)"
    } : null)
  };
  const variants = {
    primary: {
      background: hover ? "var(--color-brand-strong)" : "var(--color-brand)",
      color: "var(--color-ink-inverse)"
    },
    secondary: {
      background: hover ? "var(--color-brand-wash)" : "transparent",
      color: "var(--color-brand)",
      borderColor: "var(--color-brand)"
    },
    whatsapp: {
      background: "var(--color-whatsapp)",
      color: "var(--color-ink-inverse)"
    },
    quiet: {
      background: hover ? "var(--color-brand-wash)" : "transparent",
      color: hover ? "var(--color-brand)" : "var(--color-ink-muted)"
    }
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: "gv-btn",
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    disabled: as === "button" ? disabled : undefined
  }, rest), children, quoteCount != null && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "-0.5rem",
      right: "-0.5rem",
      minWidth: "1.35rem",
      height: "1.35rem",
      padding: "0 0.3rem",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-accent-gold)",
      color: "var(--color-ink)",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-black)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, quoteCount));
}



// components/commerce/ProductCard.jsx

/**
 * Catalogue lot card. Media frame with category + stock/sale badges, wishlist
 * heart and video play; tabular per-kg price with was-price + gold offer badge;
 * tier hint; Details + Add-to-quote actions. Lifts on hover.
 */
function ProductCard({
  name,
  tagline,
  category,
  stock = "in",
  // "in" | "low" | "sale"
  stockLabel,
  price,
  wasPrice,
  offer,
  tierHint,
  saved = false,
  media,
  onDetails,
  onAdd,
  onToggleSave,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "var(--color-surface)",
      border: "1px solid var(--color-line)",
      borderRadius: "var(--radius-card)",
      overflow: "hidden",
      fontFamily: "var(--font-sans)",
      boxShadow: hover ? "var(--shadow-lift)" : "none",
      transform: hover ? "translateY(-3px)" : "none",
      transition: "box-shadow var(--motion-base) var(--ease-out), transform var(--motion-base) var(--ease-out)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "4 / 3",
      background: "var(--color-brand-soft)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--color-brand)",
      fontWeight: "var(--weight-bold)",
      overflow: "hidden"
    }
  }, media || "[ lot photo ]", category && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "var(--space-3)",
      left: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "category"
  }, category)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "var(--space-3)",
      right: "var(--space-3)"
    }
  }, stock === "sale" ? /*#__PURE__*/React.createElement(Badge, {
    tone: "sale",
    uppercase: true
  }, stockLabel || "Sale") : /*#__PURE__*/React.createElement(Badge, {
    tone: stock === "low" ? "stock-low" : "stock-in"
  }, stockLabel || (stock === "low" ? "Stock faible" : "En stock"))), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Lire la vidéo du lot",
    style: {
      position: "absolute",
      bottom: "var(--space-3)",
      right: "var(--space-3)",
      width: "2.5rem",
      height: "2.5rem",
      borderRadius: "var(--radius-pill)",
      border: 0,
      background: "var(--color-surface)",
      color: "var(--color-brand)",
      fontSize: "var(--text-sm)",
      boxShadow: "var(--shadow-soft)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer"
    }
  }, "\u25B6"), onToggleSave && /*#__PURE__*/React.createElement("button", {
    "aria-label": saved ? "Enregistré dans la liste" : "Enregistrer dans la liste",
    onClick: onToggleSave,
    style: {
      position: "absolute",
      bottom: "var(--space-3)",
      left: "var(--space-3)",
      width: "2.5rem",
      height: "2.5rem",
      borderRadius: "var(--radius-pill)",
      border: "1px solid var(--color-line)",
      background: "var(--color-surface)",
      color: saved ? "var(--color-sale-coral)" : "var(--color-ink-faint)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "transform var(--motion-fast) var(--ease-spring)"
    }
  }, "\u2665")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-md)",
      fontWeight: "var(--weight-bold)",
      color: "var(--color-ink)"
    }
  }, name), tagline && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--space-1) 0 0",
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)"
    }
  }, tagline), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      flexWrap: "wrap",
      gap: "var(--space-2)",
      margin: "var(--space-2) 0 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFeatureSettings: "var(--font-tnum)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)",
      fontSize: "var(--text-lg)"
    }
  }, price, " ", /*#__PURE__*/React.createElement("small", {
    style: {
      fontWeight: "var(--weight-semibold)",
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)"
    }
  }, "/ kg")), wasPrice && /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: "line-through",
      color: "var(--color-ink-faint)",
      fontSize: "var(--text-sm)",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, wasPrice), offer && /*#__PURE__*/React.createElement(Badge, {
    tone: "offer"
  }, offer)), tierHint && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      margin: "var(--space-1) 0 var(--space-4)",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, tierHint), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      marginTop: tierHint ? 0 : "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    style: {
      flex: 1
    },
    onClick: onDetails
  }, "Détails"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    style: {
      flex: 1
    },
    onClick: onAdd
  }, "Ajouter au devis"))));
}



// components/forms/Chip.jsx

/**
 * Filter chip used in the catalogue toolbar. Optional tabular count. Selected
 * state fills forest green; hover/focus outline in brand.
 */
function Chip({
  selected = false,
  count = null,
  disabled = false,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "0.4rem 0.9rem",
      borderRadius: "var(--radius-pill)",
      border: "1px solid " + (selected ? "var(--color-brand)" : "var(--color-line)"),
      background: selected ? "var(--color-brand)" : "var(--color-surface)",
      color: selected ? "var(--color-ink-inverse)" : "var(--color-ink-muted)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.45 : 1,
      pointerEvents: disabled ? "none" : "auto",
      transition: "all var(--motion-fast) var(--ease-out)",
      ...style
    }
  }, rest), children, count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFeatureSettings: "var(--font-tnum)",
      color: selected ? "var(--color-ink-inverse)" : "var(--color-ink-faint)"
    }
  }, count));
}



// components/forms/SearchInput.jsx

/**
 * Search input with leading glyph. Focus ring + brand border on focus-within.
 */
function SearchInput({
  placeholder = "Rechercher des lots…",
  value,
  onChange,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      border: "1px solid " + (focused ? "var(--color-focus)" : "var(--color-line)"),
      borderRadius: "var(--radius-input)",
      padding: "0.5rem 0.9rem",
      background: "var(--color-surface)",
      minWidth: "220px",
      boxShadow: focused ? "var(--focus-ring)" : "none",
      transition: "border-color var(--motion-fast) var(--ease-out), box-shadow var(--motion-fast) var(--ease-out)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: "var(--color-ink-faint)"
    }
  }, "\uD83D\uDD0D"), /*#__PURE__*/React.createElement("input", _extends({
    type: "search",
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      border: 0,
      outline: 0,
      background: "none",
      width: "100%",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-base)",
      color: "var(--color-ink)"
    }
  }, rest)));
}



// components/forms/Stepper.jsx

/**
 * Quantity stepper for per-kg quotes. Tabular figures on the value. Optional
 * unit suffix (e.g. "kg"). Brand-green +/- controls.
 */
function Stepper({
  value = 1,
  unit = "",
  min = 0,
  onDecrease,
  onIncrease,
  style,
  ...rest
}) {
  const btn = {
    border: 0,
    background: "var(--color-surface)",
    color: "var(--color-brand)",
    width: "2.2rem",
    height: "2.2rem",
    fontFamily: "var(--font-sans)",
    fontWeight: "var(--weight-black)",
    fontSize: "var(--text-md)",
    cursor: "pointer",
    transition: "background var(--motion-fast) var(--ease-out)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      border: "1px solid var(--color-line)",
      borderRadius: "var(--radius-input)",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Diminuer",
    onClick: onDecrease,
    disabled: value <= min,
    style: {
      ...btn,
      opacity: value <= min ? 0.45 : 1
    }
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: "3.5rem",
      textAlign: "center",
      fontFeatureSettings: "var(--font-tnum)",
      fontWeight: "var(--weight-bold)",
      color: "var(--color-ink)"
    }
  }, value, unit ? " " + unit : ""), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Augmenter",
    onClick: onIncrease,
    style: btn
  }, "+"));
}



// components/forms/Switch.jsx

/**
 * "In stock only" style toggle switch. Track turns bright CTA green when on.
 */
function Switch({
  on = false,
  onChange,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--color-ink-muted)",
      cursor: "pointer",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": on,
    onClick: onChange,
    style: {
      width: "44px",
      height: "24px",
      borderRadius: "var(--radius-pill)",
      background: on ? "var(--color-brand-strong)" : "var(--color-line)",
      position: "relative",
      flex: "none",
      transition: "background var(--motion-fast) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "3px",
      left: on ? "23px" : "3px",
      width: "18px",
      height: "18px",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-surface)",
      boxShadow: "var(--shadow-soft)",
      transition: "left var(--motion-fast) var(--ease-out)"
    }
  })), children);
}



// components/marketing/FeatureCard.jsx

/**
 * Centered feature card with a radial icon tile, headline and blurb. Lifts on
 * hover. Icon tile is an art placeholder — swap `icon` for a real asset.
 */
function FeatureCard({
  icon = "🌿",
  title,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "var(--color-surface)",
      border: "1px solid var(--color-line)",
      borderRadius: "var(--radius-modal)",
      padding: "var(--space-6) var(--space-5)",
      textAlign: "center",
      boxShadow: hover ? "var(--shadow-lift)" : "var(--shadow-soft)",
      transform: hover ? "translateY(-4px)" : "none",
      transition: "transform var(--motion-base) var(--ease-out), box-shadow var(--motion-base) var(--ease-out)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "84px",
      height: "84px",
      margin: "0 auto var(--space-4)",
      borderRadius: "var(--radius-card)",
      background: "radial-gradient(circle at 30% 25%, var(--color-brand-soft), var(--color-brand-wash))",
      color: "var(--color-brand)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "var(--text-2xl)"
    }
  }, icon), /*#__PURE__*/React.createElement("h4", {
    style: {
      color: "var(--color-brand)",
      marginBottom: "var(--space-2)",
      fontWeight: "var(--weight-black)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      maxWidth: "30ch",
      margin: "0 auto"
    }
  }, children));
}



// components/marketing/Hero.jsx

/**
 * Mint-wash homepage hero. Eyebrow pill, headline with a gold accent phrase,
 * dual CTA, assurance row, and a media frame with a floating badge.
 */
function Hero({
  eyebrow = "🌿 EU wholesale · trade only",
  headline,
  accent,
  headlineTail,
  sub,
  primaryLabel = "Voir les 12 lots disponibles",
  onPrimary,
  onSecondary,
  assurances = ["COA sur chaque lot", "Conforme UE", "Tarifs dégressifs", "48h dispatch"],
  media,
  badge,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: "var(--color-bg-mint)",
      borderRadius: "var(--radius-modal)",
      padding: "var(--space-section) var(--space-gutter)",
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      gap: "var(--space-6)",
      alignItems: "center",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "0.35rem 0.9rem",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-surface)",
      border: "1px solid var(--color-line)",
      color: "var(--color-brand)",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-bold)",
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-display)",
      lineHeight: "var(--leading-tight)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)",
      margin: "var(--space-4) 0",
      letterSpacing: "-0.02em"
    }
  }, headline, " ", accent && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent-gold-ink)"
    }
  }, accent), " ", headlineTail), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-md)",
      maxWidth: "46ch",
      marginBottom: "var(--space-5)"
    }
  }, sub), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      marginBottom: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    pill: true,
    onClick: onPrimary
  }, primaryLabel), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    circle: true,
    "aria-label": "Aller au catalogue",
    onClick: onSecondary
  }, "\u2197")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-4)",
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)"
    }
  }, assurances.map(a => /*#__PURE__*/React.createElement("span", {
    key: a,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: "8px",
      height: "8px",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-brand-strong)"
    }
  }), a)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "4 / 3",
      borderRadius: "var(--radius-modal)",
      background: "var(--color-brand-soft)",
      border: "1px solid var(--color-line)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--color-brand)",
      fontWeight: "var(--weight-bold)",
      boxShadow: "var(--shadow-soft)",
      overflow: "hidden"
    }
  }, media || "[ hero image ]"), badge && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: "-1rem",
      left: "-1rem",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-card)",
      boxShadow: "var(--shadow-lift)",
      padding: "var(--space-3) var(--space-4)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-bold)",
      color: "var(--color-brand)"
    }
  }, badge.title, /*#__PURE__*/React.createElement("small", {
    style: {
      display: "block",
      fontWeight: "var(--weight-regular)",
      color: "var(--color-ink-muted)"
    }
  }, badge.sub))));
}



// components/marketing/PromoBanner.jsx

/**
 * Forest-green promo banner with a gold code pill. First-order / volume offers.
 */
function PromoBanner({
  children,
  code,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-4)",
      background: "var(--color-brand)",
      color: "var(--color-ink-inverse)",
      borderRadius: "var(--radius-card)",
      padding: "var(--space-5) var(--space-6)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, children), code && /*#__PURE__*/React.createElement("span", {
    style: {
      background: "var(--color-accent-gold)",
      color: "var(--color-ink)",
      fontWeight: "var(--weight-black)",
      padding: "0.5rem 1.1rem",
      borderRadius: "var(--radius-pill)",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, code));
}



// components/marketing/SectionHead.jsx

/**
 * Section header: gold kicker, forest headline, muted intro. `center` for the
 * category-grid style; default is left-aligned.
 */
function SectionHead({
  kicker,
  title,
  intro,
  center = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: center ? "52ch" : "60ch",
      margin: center ? "0 auto" : 0,
      textAlign: center ? "center" : "left",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), kicker && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent-gold-ink)",
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-sm)",
      textTransform: "uppercase",
      letterSpacing: "0.1em"
    }
  }, kicker), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--text-2xl)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)",
      lineHeight: "var(--leading-tight)",
      margin: "var(--space-2) 0 var(--space-3)"
    }
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      margin: 0
    }
  }, intro));
}



// components/marketing/ServiceCard.jsx

/**
 * Category card for the grow-type grid. Radial icon tile, label, small count.
 * Lifts + brand-soft border on hover.
 */
function ServiceCard({
  icon = "🌿",
  label,
  count,
  href = "#",
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: "var(--space-5) var(--space-4)",
      textAlign: "center",
      textDecoration: "none",
      background: "var(--color-surface)",
      border: "1px solid " + (hover ? "var(--color-brand-soft)" : "var(--color-line)"),
      borderRadius: "var(--radius-card)",
      boxShadow: hover ? "var(--shadow-lift)" : "none",
      transform: hover ? "translateY(-4px)" : "none",
      transition: "transform var(--motion-base) var(--ease-out), box-shadow var(--motion-base) var(--ease-out), border-color var(--motion-base) var(--ease-out)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "88px",
      height: "88px",
      borderRadius: "var(--radius-card)",
      background: "radial-gradient(circle at 30% 25%, var(--color-brand-soft), var(--color-brand-wash))",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "var(--text-2xl)"
    }
  }, icon), /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--color-ink)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-bold)"
    }
  }, label), count && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-xs)"
    }
  }, count));
}



// components/marketing/Testimonial.jsx

/**
 * Cream testimonial card. Quote plus an avatar cluster and attribution. Warm
 * cream wash sets it apart from white product cards.
 */
function Testimonial({
  quote,
  avatars = [],
  attribution,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: "var(--color-bg-cream)",
      borderRadius: "var(--radius-card)",
      padding: "var(--space-5)",
      maxWidth: "420px",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: "0 0 var(--space-4)",
      fontSize: "var(--text-md)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--color-ink)"
    }
  }, quote), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, avatars.map((a, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: "36px",
      height: "36px",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-brand-soft)",
      border: "2px solid var(--color-surface)",
      color: "var(--color-brand)",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-bold)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginLeft: i === 0 ? 0 : "-10px"
    }
  }, a))), /*#__PURE__*/React.createElement("small", {
    style: {
      color: "var(--color-ink-muted)"
    }
  }, attribution)));
}



// components/navigation/Footer.jsx

/**
 * Forest-green footer band. Brand blurb + link columns + legal strip. This is
 * the only large green fill in the system (light theme otherwise). Gold column
 * headings, pale-green links.
 */
function Footer({
  brand = "Good Vibes",
  blurb = "Fleur CBD en gros pour l’UE, tarifée au kilo. Réservé aux pros, sur devis, expédié avec documents.",
  columns = [],
  legal = ["© 2026 Good Vibes. Réservé aux professionnels · 18+.", "Prix de gros HT. Pas de vente aux particuliers."],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: "var(--color-brand)",
      color: "var(--color-ink-inverse)",
      borderRadius: "var(--radius-modal)",
      padding: "var(--space-7) var(--space-6) var(--space-5)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr repeat(3, 1fr)",
      gap: "var(--space-6)",
      marginBottom: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "38px",
      height: "38px",
      borderRadius: "var(--radius-btn)",
      background: "var(--color-surface)",
      color: "var(--color-brand)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)"
    }
  }, "GV"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)",
      color: "var(--color-ink-inverse)"
    }
  }, brand)), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--green-200)",
      fontSize: "var(--text-sm)",
      marginTop: "var(--space-3)",
      maxWidth: "34ch"
    }
  }, blurb)), columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.title
  }, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontSize: "var(--text-xs)",
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      color: "var(--gold-300)",
      marginBottom: "var(--space-3)"
    }
  }, col.title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, col.links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--green-100)",
      textDecoration: "none",
      fontSize: "var(--text-sm)"
    }
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--green-600)",
      paddingTop: "var(--space-4)",
      fontSize: "var(--text-xs)",
      color: "var(--green-200)",
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-4)",
      justifyContent: "space-between"
    }
  }, legal.map(l => /*#__PURE__*/React.createElement("span", {
    key: l
  }, l))));
}



// components/navigation/Header.jsx

/**
 * Sticky storefront header: placeholder GV logo tile + wordmark, nav links,
 * and the quote button with gold count badge. White surface, soft shadow.
 */
function Header({
  brand = "Good Vibes",
  links = ["Catalogue", "Comment ça marche", "Conformité", "Contact"],
  quoteCount = null,
  onQuote,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      position: "sticky",
      top: 0,
      zIndex: "var(--z-header)",
      background: "var(--color-surface)",
      borderBottom: "1px solid var(--color-line)",
      boxShadow: "var(--shadow-soft)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-4)",
      padding: "var(--space-3) var(--space-gutter)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "38px",
      height: "38px",
      borderRadius: "var(--radius-btn)",
      background: "var(--color-brand)",
      color: "var(--color-ink-inverse)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)"
    }
  }, "GV"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)",
      color: "var(--color-brand)",
      letterSpacing: "-0.01em"
    }
  }, brand)), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: "var(--space-5)"
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      color: "var(--color-ink-muted)",
      textDecoration: "none",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-sm)"
    }
  }, l))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    quoteCount: quoteCount,
    onClick: onQuote
  }, "Votre devis")));
}



// components/navigation/WhatsAppFloat.jsx

/**
 * Floating WhatsApp action — the quote hand-off entry point. Fixed
 * bottom-right in product (z-float). Springs on hover.
 */
function WhatsAppFloat({
  label = "Discuter sur WhatsApp",
  fixed = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: "3.5rem",
      height: "3.5rem",
      borderRadius: "var(--radius-pill)",
      border: 0,
      background: hover ? "var(--color-whatsapp-hover)" : "var(--color-whatsapp)",
      color: "var(--color-ink-inverse)",
      fontSize: "var(--text-lg)",
      boxShadow: "var(--shadow-lift)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transform: hover ? "scale(1.08)" : "none",
      transition: "transform var(--motion-fast) var(--ease-spring), background var(--motion-fast) var(--ease-out)",
      ...(fixed ? {
        position: "fixed",
        bottom: "var(--space-5)",
        right: "var(--space-5)",
        zIndex: "var(--z-float)"
      } : null),
      ...style
    }
  }, rest), "\u2706");
}



// components/overlay/AgeGate.jsx

/**
 * 18+ trade age gate. Blocks entry until the buyer confirms they're a business
 * buyer aged 18+. Centered card on the light canvas.
 */
function AgeGate({
  brand = "Good Vibes",
  title = "Réservé aux professionnels",
  body = "Ce catalogue est réservé aux acheteurs professionnels enregistrés, âgés de 18 ans ou plus. Les prix sont de gros, au kilo, HT.",
  confirmLabel = "J’ai 18 ans ou plus",
  leaveLabel = "Quitter le site",
  onConfirm,
  onLeave,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: "440px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      padding: "var(--space-6)",
      textAlign: "center",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "52px",
      height: "52px",
      borderRadius: "50%",
      background: "radial-gradient(125% 125% at 30% 18%, var(--green-600), var(--green-900))",
      boxShadow: "inset 0 0 0 1.5px var(--gold-500), var(--shadow-soft)",
      color: "var(--gold-300)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "var(--text-lg)",
      margin: "0 auto var(--space-4)"
    }
  }, "GV"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 var(--space-2)",
      fontFamily: "var(--font-display)",
      fontSize: "var(--text-2xl)",
      fontWeight: 500,
      color: "var(--color-brand)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      marginBottom: "var(--space-5)"
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: onConfirm
  }, confirmLabel), /*#__PURE__*/React.createElement(Button, {
    variant: "quiet",
    onClick: onLeave
  }, leaveLabel)));
}



// components/overlay/LegalDialog.jsx

/**
 * Legal notice dialog — compliance copy (EU hemp regs, per-batch COAs, no
 * consumer offer). No therapeutic or health claims.
 */
function LegalDialog({
  title = "Mentions légales",
  paragraphs = ["Good Vibes fournit de la fleur CBD à des entreprises enregistrées au sein de l'UE. Tous les produits respectent la réglementation UE applicable aux produits dérivés du chanvre.", "Des certificats d'analyse sont fournis par lot. Rien sur ce site ne constitue une offre aux consommateurs."],
  closeLabel = "Fermer",
  onClose,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: "560px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      padding: "var(--space-6)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 var(--space-3)",
      color: "var(--color-brand)",
      fontWeight: "var(--weight-black)"
    }
  }, title), paragraphs.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      marginBottom: "var(--space-3)"
    }
  }, p)), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: onClose
  }, closeLabel));
}



// components/overlay/ProductModal.jsx

/**
 * Product detail modal. Split media / body, attribute chips, from-price, the
 * per-kg tier table, a quantity stepper and an add-to-quote CTA with live line
 * subtotal. No card checkout — everything funnels to the quote.
 */
function ProductModal({
  name,
  fromPrice,
  attrs = [],
  description,
  tiers = [],
  activeTierIndex = 0,
  qty = 5,
  unit = "kg",
  lineSubtotal,
  media,
  onDecrease,
  onIncrease,
  onAdd,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: "860px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: "1fr 1.2fr",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-brand-soft)",
      minHeight: "320px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--color-brand)",
      fontWeight: "var(--weight-bold)",
      overflow: "hidden"
    }
  }, media || "[ lot media ]"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-6)"
    }
  }, attrs.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2)",
      marginBottom: "var(--space-4)"
    }
  }, attrs.map((a, i) => /*#__PURE__*/React.createElement(Badge, {
    key: i,
    tone: "attr"
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--color-ink-muted)",
      fontWeight: "var(--weight-semibold)"
    }
  }, a.label), " ", a.value))), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-xl)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)"
    }
  }, name), fromPrice && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFeatureSettings: "var(--font-tnum)",
      fontSize: "var(--text-lg)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-ink)",
      margin: "var(--space-2) 0"
    }
  }, "from ", fromPrice, " ", /*#__PURE__*/React.createElement("small", {
    style: {
      color: "var(--color-ink-muted)",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-sm)"
    }
  }, "/ kg \xB7 excl. VAT")), description && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      marginBottom: "var(--space-4)"
    }
  }, description), /*#__PURE__*/React.createElement(TierTable, {
    tiers: tiers,
    activeIndex: activeTierIndex,
    style: {
      marginBottom: "var(--space-4)"
    }
  }), /*#__PURE__*/React.createElement(Stepper, {
    value: qty,
    unit: unit,
    min: 1,
    onDecrease: onDecrease,
    onIncrease: onIncrease
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      marginTop: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: onAdd
  }, "Ajouter au devis"), lineSubtotal && /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      fontFeatureSettings: "var(--font-tnum)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)",
      textAlign: "right"
    }
  }, lineSubtotal, /*#__PURE__*/React.createElement("small", {
    style: {
      display: "block",
      fontWeight: "var(--weight-regular)",
      color: "var(--color-ink-muted)"
    }
  }, "line subtotal")))));
}



// components/overlay/QuoteDrawer.jsx

/**
 * Quote drawer — the cart analogue. Line items with per-kg maths, estimated
 * total, and a WhatsApp hand-off (no card checkout). Empty state included.
 */
function QuoteDrawer({
  items = [],
  total,
  onClose,
  onChangeQty,
  onRemove,
  onSend,
  onBrowse,
  style,
  ...rest
}) {
  const empty = items.length === 0;
  return /*#__PURE__*/React.createElement("aside", _extends({
    style: {
      width: "380px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "var(--space-4) var(--space-5)",
      borderBottom: "1px solid var(--color-line)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-md)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)"
    }
  }, "Votre devis", empty ? "" : ` · ${items.length} lot${items.length > 1 ? "s" : ""}`), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Fermer",
    style: {
      border: 0,
      background: "none",
      color: "var(--color-ink-faint)",
      fontSize: "var(--text-md)",
      cursor: "pointer"
    }
  }, "\u2715")), empty ? /*#__PURE__*/React.createElement(EmptyState, {
    glyph: "\uD83C\uDF3F",
    title: "Votre devis est vide",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: onBrowse
    }, "Parcourir le catalogue")
  }, "Ajoutez des lots en kilos et nous chiffrons l’ensemble du devis sur WhatsApp.") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-4) var(--space-5)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)"
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "52px",
      height: "52px",
      borderRadius: "var(--radius-btn)",
      background: "var(--color-brand-soft)",
      flex: "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)"
    }
  }, it.name), /*#__PURE__*/React.createElement("small", {
    style: {
      color: "var(--color-ink-muted)",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, it.qty, " kg \xD7 ", it.unitPrice, "/kg = ", it.lineTotal)), /*#__PURE__*/React.createElement(Stepper, {
    value: it.qty,
    min: 1,
    onDecrease: () => onChangeQty && onChangeQty(i, -1),
    onIncrease: () => onChangeQty && onChangeQty(i, 1)
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => onRemove && onRemove(i),
    "aria-label": "Retirer",
    style: {
      border: 0,
      background: "none",
      color: "var(--color-ink-faint)",
      cursor: "pointer"
    }
  }, "\u2715"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      paddingTop: "var(--space-3)",
      borderTop: "1px solid var(--color-line)",
      fontWeight: "var(--weight-black)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Total estimé"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFeatureSettings: "var(--font-tnum)",
      fontSize: "var(--text-lg)",
      color: "var(--color-brand)"
    }
  }, total))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-4) var(--space-5) var(--space-5)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "whatsapp",
    size: "lg",
    onClick: onSend
  }, "Envoyer le devis sur WhatsApp"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-xs)",
      color: "var(--color-ink-faint)"
    }
  }, "Pas de paiement par carte. Notre équipe confirme la disponibilité, les tarifs dégressifs et la livraison sur WhatsApp."))));
}
export { TierTable, Alert, Badge, EmptyState, Button, ProductCard, Chip, SearchInput, Stepper, Switch, FeatureCard, Hero, PromoBanner, SectionHead, ServiceCard, Testimonial, Footer, Header, WhatsAppFloat, AgeGate, LegalDialog, ProductModal, QuoteDrawer };
