# Georgia Economic Data Dashboard (2012 - 2026)

A premium, localized economic analytics dashboard designed for high-fidelity visualization of Republic of Georgia macroeconomic indicators, consumer commodities, and National Bank indicators. Built on Next.js (App Router), Tailwind CSS, Recharts, and the A.N.T. (Action, Navigation, Template) architecture.

---

## Features

- **Double-Localization**: Fully localized in Georgian (KA) and English (EN) using subfolder routing (`/ka`, `/en`) and zero-dependency compilation.
- **Dynamic Dark Theme**: Fully class-based dark mode driven by `next-themes` and variables from the Tailwind configuration.
- **Premium Data Analytics**: Real-time calculated indicators (CAGR, Pearson Correlation coefficients) and custom Recharts visualizers (HeroTrend area chart, line dynamics, dual-axis comparison charts).
- **Responsive Architecture**: Fits all screen viewports natively.

---

## Local Development Setup

Follow these steps to run the project locally on your machine:

### Prerequisites
- **Node.js**: Version `v20` or higher is recommended.
- **npm**: Version `v10` or higher.

### Step-by-Step Installation

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd saiti4
   ```

2. **Install Dependencies**
   Installs Next.js core, Recharts, Lucide-react, Tailwind dependencies, and Next Themes.
   ```bash
   npm install
   ```

3. **Run the Development Server**
   Launches the Next.js development server.
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

4. **Build and Compile**
   Optimizes and generates the production static bundle.
   ```bash
   npm run build
   ```

---

## Decoupling the Mock Data Layer & Substituting Live API Requests

To transition this application from static mock data to real-time ingestion from **Geostat (National Statistics Office of Georgia)** and the **National Bank of Georgia (NBG)**, follow these instructions to safely decouple the current mock layers:

### Step 1: Define API Response Types
Update [dashboard.d.ts](file:///z:/saiti4/src/types/dashboard.d.ts) to match the JSON payloads returned by Geostat or NBG.
For example, if Geostat returns raw index structures, define a mapper interface:
```typescript
// src/types/api.ts
export interface GeostatInflationResponse {
  MntCode: string;
  IndicatorValue: number;
  Period: string; // e.g. "2026"
}
```

### Step 2: Implement Ingestion Actions
Create a new file `src/lib/actions/api.ts` to host your data fetching routines. Fetch data server-side using standard fetch options to enable caching and revalidation:

```typescript
// src/lib/actions/api.ts
import { TimeSeriesData, MacroMetric } from '@/types/dashboard';

const GEOSTAT_BASE_URL = 'https://api.geostat.ge/v1';
const NBG_BASE_URL = 'https://nbg.gov.ge/api';

/**
 * Fetches real-time cumulative CPI inflation data from Geostat.
 * Uses Next.js revalidate option to cache the data for 24 hours.
 */
export async function getLiveInflationData(): Promise<TimeSeriesData> {
  try {
    const res = await fetch(`${GEOSTAT_BASE_URL}/inflation/cumulative?start=2012&end=2026`, {
      next: { revalidate: 86400 } // Cache for 24 hours
    });
    
    if (!res.ok) throw new Error('Failed to fetch Geostat records');
    const data = await res.json();
    
    // Map response structure to conform exactly to TimeSeriesData interface
    return data.map((point: any) => ({
      year: point.Period,
      value: Number(point.IndicatorValue)
    }));
  } catch (error) {
    console.error('Decoupling fallback - returning mock data:', error);
    // Fallback to static mockData if API is down
    const { mainChartData } = await import('@/lib/mockData');
    return mainChartData;
  }
}
```

### Step 3: Transition Page components to Server-Side Loaders
Update the localized home page [page.tsx](file:///z:/saiti4/src/app/[locale]/page.tsx) to import these async actions and await them directly on the server before passing them to client templates. This keeps data fetching fully decoupled from view templates.

```typescript
// src/app/[locale]/page.tsx
import React from 'react';
import { getDictionary } from '@/lib/i18n/dictionary';
import { Locale } from '@/types/i18n';
import { getLiveInflationData } from '@/lib/actions/api';
import { HeroTrendChart } from '@/components/dashboard/HeroTrendChart';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function DashboardPage({ params }: PageProps) {
  const { locale } = await params;
  const currentLocale = (locale === 'en' ? 'en' : 'ka') as Locale;
  const dict = getDictionary(currentLocale);

  // Await live data fetching from Geostat API on the server
  const liveChartData = await getLiveInflationData();

  return (
    <div className="space-y-10">
      <section className="w-full">
        {/* Render chart dynamically with live fetched data */}
        <HeroTrendChart data={liveChartData} />
      </section>
      {/* ... rest of widgets ... */}
    </div>
  );
}
```

### Step 4: Configure Environment Variables
Create a `.env.local` file in the root directory to store your API endpoints and secure tokens. Next.js will automatically ingest these values:
```env
NEXT_PUBLIC_GEOSTAT_API_KEY=your_geostat_api_key_here
NEXT_PUBLIC_NBG_API_URL=https://nbg.gov.ge/api
```
Read them inside the API action code using `process.env.NEXT_PUBLIC_GEOSTAT_API_KEY`.
