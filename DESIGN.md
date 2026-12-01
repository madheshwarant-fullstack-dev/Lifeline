# LIFELINE — Impeccable Design System

## 1. Product Truth & Modes

LIFELINE is a real-time, non-commercial emergency blood donation and hospital transfusion network across India.

### Surface Modes
- **Persuade (Public Pages & Hero)**: High-trust, minimal white healthcare aesthetic. Clear typographic hierarchy, ample whitespace, subtle medical red accents, and a signature organic falling blood drop moment.
- **Operate (Dashboards & Portals)**: Precision, restraint, scanability. Zero decorative distractions. Crisp 1px hairline borders, high-contrast typography, clear status telemetry, and responsive touch-first controls.
- **Read (FAQs, Information, Guidelines)**: Structured for effortless comprehension, optimal reading measure (65–75ch), and clean typography.

---

## 2. Color Palette & Tokens

Strict minimal white and blood-red healthcare palette. No heavy red backgrounds; red is strictly an active accent and focal life-critical signal.

```css
:root {
  /* Core Accents */
  --primary-red: #D62828;        /* Focal Action & Life-Critical Highlights */
  --primary-red-hover: #B71C1C;  /* Deep Crimson Hover */
  --secondary-red: #E63946;      /* Secondary Medical Accent */
  --soft-red: #FFF5F5;           /* Soft Red Surface Tint */
  --soft-red-border: rgba(214, 40, 40, 0.16);

  /* Neutrals & Surfaces */
  --white: #FFFFFF;              /* Crisp Pure White Surface */
  --main-bg: #F8FAFC;            /* Clean Medical Slate-Light Background */
  --surface-subtle: #F1F5F9;     /* Subtle Secondary Surface */
  --border-color: #E2E8F0;       /* Hairline Border (1px crisp) */
  --border-focus: #D62828;

  /* Typography (WCAG AAA / AA Guaranteed) */
  --text-dark: #0F172A;          /* Deep Slate Primary Text (14:1 contrast on white) */
  --text-muted: #64748B;         /* Secondary Text (4.6:1 contrast on white) */
  --text-subtle: #94A3B8;

  /* Clinical Status */
  --success: #16A34A;
  --success-soft: #F0FDF4;
  --warning: #F59E0B;
  --warning-soft: #FFFBEB;
  --emergency: #D62828;
  --emergency-soft: #FFF5F5;

  /* Geometry & Radii */
  --card-radius: 14px;           /* Standard Card Radius (14px) */
  --button-radius: 8px;          /* Standard Button Radius (8px) */
  --chip-radius: 9999px;         /* Rounded Pill Chips */
  
  /* Sizing */
  --bc-btn-height: 42px;
  --bc-btn-sm-height: 34px;
  --bc-input-height: 42px;

  /* Natural Depth & Shadows */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.06), 0 4px 6px -2px rgba(0, 0, 0, 0.02);
}
```

---

## 3. Impeccable Craft Floor Rules

1. **Browser Surfaces**:
   - `::selection`: Soft crimson tint (`#FEE2E2` with `#991B1B` text).
   - `caret-color`: `var(--primary-red)`.
   - `tabular-nums`: Tabular numerals applied to all statistics, timestamps, counters, and table data.
   - Accessible Focus: Clear `:focus-visible` ring (`2px solid var(--primary-red)` with `2px` offset).
2. **Card Elevation**:
   - Declare elevation once: 1px hairline border (`#E2E8F0`) with soft natural shadow (`var(--shadow-xs)`).
   - No ghost cards (no redundant heavy shadow under a thick border).
3. **Refuse One-Sided Borders on Rounded Boxes**:
   - No `border-left: 4px solid ...` or `border-top: 3px solid ...` on rounded cards.
   - Use full subtle borders, clean background tints, or semantic leading icons instead.
4. **Refuse Formulaic Eyebrows / Kickers**:
   - Let headings carry their own authority with proper scale and weight.
5. **Spacing & Rhythm**:
   - Ample section separation (`py-5 py-lg-6`).
   - Tighter internal groupings within cards.
   - More whitespace above headings than below them.
6. **Touch Targets & Accessibility**:
   - Minimum 44x44px touch envelope for primary controls.
   - Body measure maintained at 65–75ch for optimal reading.
   - High contrast text across all surfaces (>= 4.5:1).
7. **Signature Motion**:
   - Exactly one authored moment: the organic Falling Blood Drop Hero animation on the landing page with physics-based squash, expanding splash ripples, and biological heartbeat float.

