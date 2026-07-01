'use client';

import React, { useMemo, useState } from 'react';
import { getDictionary } from '@/lib/i18n/dictionary';
import { inflationData } from '@/lib/data/inflationData';
import { Locale } from '@/types/i18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { formatPercent } from '@/lib/utils/tailwind';
import { findMinMax, calculateAverage } from '@/lib/actions/stats';
import { Percent, TrendingUp, Calendar, AlertCircle } from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: string }>;
}

type InflationKey = 'headlineInflation' | 'foodInflation' | 'energyInflation' | 'gdpGrowthRate';

export default function InflationPage({ params }: PageProps) {
  const { locale } = React.use(params);
  const currentLocale = (locale === 'en' ? 'en' : 'ka') as Locale;
  const dict = getDictionary(currentLocale);

  const [selectedMetric, setSelectedMetric] = useState<InflationKey>('headlineInflation');

  const stats = useMemo(() => {
    const minMax = findMinMax(inflationData, selectedMetric);
    const avg = calculateAverage(inflationData, selectedMetric);

    return {
      avg,
      min: minMax.min,
      minYear: minMax.minYear,
      max: minMax.max,
      maxYear: minMax.maxYear,
    };
  }, [selectedMetric]);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <Percent className="w-6 h-6 text-indigo-500" />
          {dict.nav.inflation}
        </h1>
        <p className="text-sm text-muted-foreground">
          {dict.dashboard.macroInflation}
        </p>
      </div>

      {/* Control Card */}
      <Card className="glass-panel">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                {dict.nav.inflation}
              </span>
              <h2 className="text-lg font-bold text-foreground">
                {dict.inflation[selectedMetric]}
              </h2>
              <p className="text-xs text-muted-foreground">
                {dict.inflation[
                  selectedMetric === 'headlineInflation'
                    ? 'headlineDesc'
                    : selectedMetric === 'foodInflation'
                    ? 'foodDesc'
                    : selectedMetric === 'energyInflation'
                    ? 'energyDesc'
                    : 'gdpDesc'
                ]}
              </p>
            </div>
            
            <div className="w-64">
              <Select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value as InflationKey)}
                options={[
                  { value: 'headlineInflation', label: dict.inflation.headlineInflation },
                  { value: 'foodInflation', label: dict.inflation.foodInflation },
                  { value: 'energyInflation', label: dict.inflation.energyInflation },
                  { value: 'gdpGrowthRate', label: dict.inflation.gdpGrowthRate },
                ]}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              საშუალო მაჩვენებელი (Average Rate)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black ${stats.avg >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {formatPercent(stats.avg)}
            </div>
            <CardDescription className="mt-1">
              საშუალო წლიური მაჩვენებელი (2012-2026)
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              მინიმალური მაჩვენებელი (Min Rate)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black ${stats.min >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {formatPercent(stats.min)}
            </div>
            <CardDescription className="mt-1">
              წელი: {stats.minYear}
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              მაქსიმალური მაჩვენებელი (Max Rate)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black ${stats.max >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {formatPercent(stats.max)}
            </div>
            <CardDescription className="mt-1">
              წელი: {stats.maxYear}
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Historical Data Table */}
      <Card className="border border-border/40 overflow-hidden">
        <CardHeader className="pb-4">
          <CardTitle>მაკროეკონომიკური მაჩვენებლების ცხრილი (Macroeconomic Table)</CardTitle>
          <CardDescription>წლიური ინფლაციის ქვეჯგუფები და რეალური მშპ-ის ზრდა (2012-2026)</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-secondary/40 border-b border-border/50 text-xs font-bold text-muted-foreground uppercase">
                  <th className="px-6 py-4">{dict.charts.year}</th>
                  <th className="px-6 py-4">{dict.inflation.headlineInflation}</th>
                  <th className="px-6 py-4">{dict.inflation.foodInflation}</th>
                  <th className="px-6 py-4">{dict.inflation.energyInflation}</th>
                  <th className="px-6 py-4">{dict.inflation.gdpGrowthRate}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/20 text-sm">
                {inflationData.map((row) => (
                  <tr
                    key={row.year}
                    className="hover:bg-secondary/20 transition-all duration-150"
                  >
                    <td className="px-6 py-4 font-bold text-foreground flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      {row.year}
                    </td>
                    <td
                      className={`px-6 py-4 font-semibold ${
                        selectedMetric === 'headlineInflation' ? 'text-indigo-400 font-bold' : ''
                      } ${row.headlineInflation >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}
                    >
                      {formatPercent(row.headlineInflation)}
                    </td>
                    <td
                      className={`px-6 py-4 font-semibold ${
                        selectedMetric === 'foodInflation' ? 'text-indigo-400 font-bold' : ''
                      } ${row.foodInflation >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}
                    >
                      {formatPercent(row.foodInflation)}
                    </td>
                    <td
                      className={`px-6 py-4 font-semibold ${
                        selectedMetric === 'energyInflation' ? 'text-indigo-400 font-bold' : ''
                      } ${row.energyInflation >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}
                    >
                      {formatPercent(row.energyInflation)}
                    </td>
                    <td
                      className={`px-6 py-4 font-semibold ${
                        selectedMetric === 'gdpGrowthRate' ? 'text-indigo-400 font-bold' : ''
                      } ${row.gdpGrowthRate >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}
                    >
                      {formatPercent(row.gdpGrowthRate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
