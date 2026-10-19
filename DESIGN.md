# ZAG Digital — Design System & Visual Guidelines
<!-- Impeccable Design Standard for AI & Engineers -->

## 1. Product Identity & Brand Voice
- **Name:** ZAG Digital Indonesia (CV IT Konsultan)
- **Domain:** [zagdigitalid.com](https://zagdigitalid.com)
- **Official Instagram:** [@zagdigital.id](https://instagram.com/zagdigital.id)
- **Positioning:** High-End Software Engineering, Enterprise Information Systems (Logistics / ERP), and Smart Hardware IoT (Face ID Gates & Biometric Lockers).
- **Visual Voice:** Precise, Architectural, Modern, Trustworthy, Restrained Enterprise.
- **Target Audience:** Business Owners, Operations Directors, IT Managers, and Entrepreneurs who value rock-solid stability and real execution over gimmicks.

---

## 2. Core Design Principles (Anti "AI Slop")

### ❌ What We Strictly Avoid:
1. **No Meaningless Neon Blobs:** No excessive random purple/pink blurs that serve no navigational or content purpose.
2. **No "Cards Nested in Cards":** Do not put boxed cards inside another heavy boxed card. Use whitespace, subtle dividers, and typography hierarchy instead of repetitive borders.
3. **No Low-Contrast Text:** Text must never blend into dark backgrounds. Secondary text must meet WCAG AA contrast standards ($\ge$ 4.5:1 ratio).
4. **No Cluttered Gradients:** Gradients are reserved exclusively for primary CTA buttons and subtle hero accent headlines—never on ordinary body elements.
5. **No Decorative Bloat:** Every badge, icon, and button must communicate a real piece of information or action.

### ✅ What We Enforce:
1. **Official Brand Identity Alignment:** All accent colors, badges, and glows align directly with the official Instagram logo palette (`#244890` Royal Cobalt Blue + `#38bdf8` Sky Wave + Pure Crisp White).
2. **Intentional Hierarchy:** The most important action (WhatsApp Consultation) must be unmistakably clear on every viewport.
3. **Tactile Micro-Interactions:** Buttons have active scaling (`active:scale-[0.98]`), borders brighten on hover (`hover:border-sky-500/50`), and transitions are swift ($150\text{ms} - 250\text{ms}$).
4. **Proof-First Presentation:** Emphasize live links, real screenshots, verified metrics, and contractual guarantees (e.g., 30-Day Free Minor Maintenance).
5. **Responsive Integrity:** Flawless layout on 360px mobile viewports through 4K displays.

---

## 3. Color Tokens & Semantic Usage (Instagram Logo Aligned)

```
Background Primary   : #080d1a (Deep Royal Navy - matches logo dark undertones)
Background Surface   : #0c1428 (Elevated Card Surface)
Background Hover     : #131f3d (Interactive Hover Surface)

Border Subtle        : rgba(255, 255, 255, 0.08)
Border Hover         : rgba(56, 189, 248, 0.40) (Sky Blue Glow)

Text Primary         : #f8fafc (Slate 50 - High Crisp Readability)
Text Secondary       : #cbd5e1 (Slate 300 - High Contrast Description)
Text Muted           : #94a3b8 (Slate 400 - Metadata & Labels)

Brand Cobalt Royal   : #244890 / #1e3a8a (Official Instagram Monogram Background)
Brand Ocean Azure    : #2563eb / #3b82f6 (Primary Interactive Action Gradients)
Brand Sky Wave       : #38bdf8 / #7dd3fc (Official Wave Highlights & Badges)
Accent Emerald       : #10b981 (Active WhatsApp & Verification Status)
Accent Ice White     : #ffffff (ZAG Monogram & Primary Typography)
```

---

## 4. Typography Scale

- **Display Headline:** `text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight`
- **Section Heading (H2):** `text-3xl sm:text-4xl font-extrabold tracking-tight text-white`
- **Card Heading (H3):** `text-xl font-bold text-white`
- **Body Regular:** `text-sm sm:text-base text-slate-300 leading-relaxed`
- **Micro / Badge:** `text-xs font-mono tracking-wider font-semibold`
- **Fonts:**
  - Primary UI: `Plus Jakarta Sans`, sans-serif
  - Code & Metrics: `JetBrains Mono`, monospace

---

## 5. Component Patterns

### Buttons
- **Primary CTA:** `bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 active:scale-[0.98]`
- **Secondary CTA:** `bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-slate-200 rounded-xl`
- **WhatsApp Direct:** `bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-md shadow-emerald-500/20`

### Cards
- Elevated surface `#0c1428` with subtle border `border-slate-800/80`
- Hover state: `hover:border-sky-500/40 hover:bg-slate-900/80`
- Padding: `p-6 sm:p-7` with consistent border radius `rounded-2xl`
