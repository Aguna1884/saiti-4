p# Project Map - Economic Data Dashboard (Georgian Language)

## 1. System Pilot Identity & Protocol Acknowledgement
- **Identity**: Confirmed as **System Pilot**.
- **Mission**: Build deterministic, self-healing automation and a highly scalable Next.js frontend application.
- **Protocol**: Under **B.L.A.S.T. (Blueprint, Link, Architect, Stylize, Trigger)**, this document serves as the **Link** (Source of Truth).
- **Architecture**: Enforces the **A.N.T. 3-layer architecture** (Action, Navigation, Template) to isolate state, page structures, and view layouts.

---

## 2. Directory Structure Blueprint (Proposed)
We propose a clean Next.js App Router structure nested inside a `src/` directory for maximum clarity and separation.

```text
z:/saiti4/
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts               <-- Custom Tailwind configurations
├── tsconfig.json
├── project_map.md                   <-- Source of Truth (This File)
├── styles/
│   └── globals.css                  <-- Enforced styling and Google Font (Noto Sans Georgian)
└── src/
    ├── app/                         <-- NAVIGATION LAYER (N)
    │   ├── [locale]/
    │   │   ├── layout.tsx           <-- Localized root layout (theme/i18n context)
    │   │   ├── page.tsx             <-- Dashboard main view (combines widgets)
    │   │   ├── inflation/
    │   │   │   └── page.tsx         <-- Inflation detailed analysis page
    │   │   └── goods/
    │   │       └── page.tsx         <-- Goods prices detailed analysis page
    │   ├── layout.tsx               <-- Root layout (handles routing redirections)
    │   └── page.tsx                 <-- Redirect page to default locale (ka)
    ├── components/                  <-- TEMPLATE LAYER (T)
    │   ├── ui/                      <-- Reusable atomic UI (glassmorphic buttons, select, cards)
    │   │   ├── Button.tsx
    │   │   ├── Card.tsx
    │   │   ├── Select.tsx
    │   │   └── ThemeToggle.tsx
    │   ├── charts/                  <-- Recharts wrappers
    │   │   ├── LineChart.tsx
    │   │   ├── BarChart.tsx
    │   │   ├── AreaChart.tsx
    │   │   └── ComparisonChart.tsx
    │   └── layout/                  <-- Frame elements (not page logic dependent)
    │       ├── Header.tsx
    │       ├── Sidebar.tsx
    │       └── Footer.tsx
    ├── lib/                         <-- ACTION LAYER (A)
    │   ├── actions/                 <-- Business logic handlers and data calculations
    │   │   ├── stats.ts             <-- CAGR, average inflation, correlation coefficient math
    │   │   └── filters.ts           <-- Dynamic year-range and category filters
    │   ├── data/                    <-- Static localized datasets (2012-2026)
    │   │   ├── goodsData.ts         <-- Price records for eggs, bread, fuel, milk, meat
    │   │   └── inflationData.ts     <-- Macroeconomic inflation indicators
    │   ├── i18n/                    <-- Translation mapping & dynamic dictionaries
    │   │   ├── dictionary.ts        <-- Dynamic locale loading utility
    │   │   └── locales.ts           <-- Available languages configuration
    │   └── utils/                   <-- General utility functions
    │       └── tailwind.ts          <-- clsx & tailwind-merge (cn utility)
    ├── locales/                     <-- Core translation JSONs
    │   ├── ka.json                  <-- Main Georgian translations
    │   └── en.json                  <-- English fallback/translation
    └── types/                       <-- TypeScript Interface Specifications
        ├── index.ts                 <-- Shared types
        ├── data.ts                  <-- PricePoint and InflationPoint schemas
        └── i18n.ts                  <-- Translation schemas
```

---

## 3. Data Schema Mapping

### A. Consumer Goods Price Schema (`types/data.ts`)
Tracks annual average prices of essential products in Georgian Lari (GEL) from 2012 to 2026.
```typescript
export interface PricePoint {
  year: number;     // Range: 2012 - 2026
  eggs: number;     // Price for 10-pack in GEL
  bread: number;    // Price for 1 loaf in GEL
  fuel: number;     // Price for 1 liter of Regular Petrol in GEL
  milk: number;     // Price for 1 liter of Milk in GEL
  meat: number;     // Price for 1 kg of Beef in GEL
}
```

### B. Macroeconomic Inflation Schema (`types/data.ts`)
Tracks macroeconomic factors reflecting general purchasing power indices.
```typescript
export interface InflationPoint {
  year: number;              // Range: 2012 - 2026
  headlineInflation: number; // General consumer price index change (%)
  foodInflation: number;     // CPI Food subgroup change (%)
  energyInflation: number;   // CPI Utility/Energy subgroup change (%)
  gdpGrowthRate: number;     // Real GDP growth rate (%)
}
```

---

## 4. A.N.T. 3-Layer Architecture Execution Model

### Layer 1: Action (A) - Pure Business Logic
- Represents the core engine of the application.
- Reads raw static data and formats it for charts and metrics grids.
- Calculations run in pure JavaScript/TypeScript:
  - **`calculateCorrelation(goodsKey, inflationKey)`**: Identifies Pearson correlation coefficient between food commodity spikes and headline CPI inflation.
  - **`calculateCAGR(startValue, endValue, periods)`**: Annual compound growth rate of goods.
  - **`formatCurrency(amount, locale)`**: Formats values into Georgian Lari (e.g. `₾3.50`).

### Layer 2: Navigation (N) - Layout, Routing, and URL State
- Governs pages and handles routing parameters.
- Uses dynamic locale routing `[locale]` to render translations on the server.
- Uses page search parameters (`searchParams`) for dashboard state (e.g. `?start=2015&end=2024&focus=meat`).
- Acts as the Orchestrator: Fetches the required localized data and passes it down to the UI templates. No direct rendering of Recharts SVG structures here.

### Layer 3: Template (T) - Reusable Visual Interfaces
- Stateless and styling-heavy presentation layer.
- Styled using Tailwind CSS, supporting dark-mode (`dark:`) out of the box with custom HSL theme variables.
- Uses glassmorphism and subtle animations (e.g., hover scaling, chart fading transitions).
- Components accept data as props and notify parent components through handlers (e.g. `onChangeRange`).

---

## 5. Styling and Aesthetics Strategy
- **Base Theme**: Class-based dark mode switching via `next-themes`, default set to dark mode.
- **Color Palette (tailored from DESIGN.md and saiti_2)**:
  - **primary**: Deep Slate Blue (`#1e3a8a`) and hover/active blues (`#2563eb` / `#3b82f6`).
  - **semantic-red**: Severe Red / Deficit (`#dc2626`).
  - **semantic-green**: Growth Green / Surplus (`#15803d`).
  - **semantic-yellow**: Warning Yellow (`#b45309`).
  - **background**: `#f3f4f6` (light background) and `#0f172a` (dark background).
  - **surface**: `#ffffff` (light card background) and `#1e293b` (dark card background).
- **Typography**: Enforces the `Noto Sans Georgian` Google Font dynamically for all Georgian text interfaces.
- **Visuals**: Glassmorphic borders (`backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50`).
- **Charts**: Recharts curves using dynamic CSS variable bindings (`var(--primary)`, `var(--semantic-red)`, `var(--semantic-green)`) with custom Georgian tooltips and interactive active-dot behaviors.

---

## 6. Dynamic Internationalization (i18n) Plan
- Directory locale subfolder routing standard (e.g., `/ka` or `/en`).
- Custom context-based dynamic locale translation manager (`src/lib/i18n/dictionary.ts`) containing:
  ```json
  {
    "ka": {
      "dashboardTitle": "ეკონომიკური მონაცემების პანელი",
      "inflation": "ინფლაცია",
      "goods": "სამომხმარებლო საქონელი",
      "eggs": "კვერცხი",
      "bread": "პური",
      "fuel": "საწვავი",
      "milk": "რძე",
      "meat": "ხორცი",
      "yearRange": "წლების დიაპაზონი"
    }
  }
  ```
- Fast translation helper `t(key)` bound to current page locale.
