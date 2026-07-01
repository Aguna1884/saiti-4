'use client';

import React from 'react';
import { useParams } from 'next/navigation';

export function Footer() {
  const params = useParams();
  const currentLocale = params?.locale === 'en' ? 'en' : 'ka';

  return (
    <footer className="w-full border-t border-slate-200/50 dark:border-slate-800/50 py-5 px-6 md:px-12 mt-12 bg-white/40 dark:bg-slate-950/20 text-[11px] text-muted-foreground/60 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 font-bold">
        {/* Sources logo list on left */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span>{currentLocale === 'ka' ? 'წყაროები:' : 'Sources:'}</span>
          <span className="text-slate-700 dark:text-slate-300 font-extrabold">{currentLocale === 'ka' ? 'საქსტატი' : 'Geostat'}</span>
          <span className="text-muted-foreground/30">•</span>
          <span className="text-slate-700 dark:text-slate-300 font-extrabold">{currentLocale === 'ka' ? 'საქართველოს ეროვნული ბანკი' : 'National Bank of Georgia'}</span>
          <span className="text-muted-foreground/30">•</span>
          <span className="text-slate-700 dark:text-slate-300 font-extrabold">World Bank</span>
          <span className="text-muted-foreground/30">•</span>
          <span className="text-slate-700 dark:text-slate-300 font-extrabold">IMF</span>
        </div>

        {/* Last updated on right */}
        <div>
          {currentLocale === 'ka' ? 'ბოლო განახლება: მაისი 2024' : 'Last updated: May 2024'}
        </div>
      </div>
    </footer>
  );
}
