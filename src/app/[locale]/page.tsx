import React from 'react';
import { getDictionary } from '@/lib/i18n/dictionary';
import { Locale } from '@/types/i18n';
import { goodsData } from '@/lib/data/goodsData';
import { inflationData } from '@/lib/data/inflationData';

// Mock data and components
import {
  mainChartData,
  macroMetrics,
  productPrices,
  purchasingPowerRecords,
} from '@/lib/mockData';
import { HeroTrendChart } from '@/components/dashboard/HeroTrendChart';
import { SummaryMetricGrid } from '@/components/dashboard/SummaryMetricGrid';
import { InflationDynamicsCard } from '@/components/dashboard/InflationDynamicsCard';
import { ProductComparisonList } from '@/components/dashboard/ProductComparisonList';
import { PurchasingPowerCard } from '@/components/dashboard/PurchasingPowerCard';
import { ExtendedStatsPanel } from '@/components/dashboard/ExtendedStatsPanel';
import { BottomQuickActions } from '@/components/dashboard/BottomQuickActions';

// Original interactive tools client
import { DashboardClient } from '@/components/dashboard/DashboardClient';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function DashboardPage({ params }: PageProps) {
  const { locale } = await params;
  const currentLocale = (locale === 'en' ? 'en' : 'ka') as Locale;
  const dict = getDictionary(currentLocale);

  return (
    <div className="space-y-10">
      {/* 1. Full-Width Background Hero Trend Area */}
      <section className="w-full">
        <HeroTrendChart data={mainChartData} />
      </section>

      {/* 2. 6-Column Summary Metric Grid */}
      <section className="w-full">
        <SummaryMetricGrid metrics={macroMetrics} />
      </section>

      {/* 3. Three-Column Analytics Layout (Inflation, Products, Purchasing Power) */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full" id="comparison">
        <InflationDynamicsCard data={inflationData} />
        <ProductComparisonList products={productPrices} />
        <div id="purchasing-power" className="w-full">
          <PurchasingPowerCard data={purchasingPowerRecords} />
        </div>
      </section>

      {/* 4. Complete Category-by-Category Extended Stats Panel */}
      <section className="w-full">
        <ExtendedStatsPanel currentLocale={currentLocale} />
      </section>

      {/* 5. Bottom row of 5 quick actions from mockup */}
      <section className="w-full">
        <BottomQuickActions currentLocale={currentLocale} />
      </section>

      {/* Divider */}
      <div className="border-t border-border/20 pt-8 mt-12">
        <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-6">
          ინტერაქტიული დეტალური ანალიზის მოდული
        </h3>
        <DashboardClient
          goodsData={goodsData}
          inflationData={inflationData}
          dict={dict}
        />
      </div>
    </div>
  );
}
