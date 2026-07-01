'use client';

import React, { useState, useMemo } from 'react';
import { PricePoint, InflationPoint, GoodsKey, InflationKey } from '@/types/data';
import { Dictionary } from '@/types/i18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { LineChart } from '../charts/LineChart';
import { BarChart } from '../charts/BarChart';
import { ComparisonChart } from '../charts/ComparisonChart';
import { calculateAverage, findMinMax, calculateCAGR } from '@/lib/actions/stats';
import { formatPercent, formatGEL } from '@/lib/utils/tailwind';
import { TrendingUp, Percent, Award, ShoppingBag, BarChart3, HelpCircle } from 'lucide-react';

interface DashboardClientProps {
  goodsData: PricePoint[];
  inflationData: InflationPoint[];
  dict: Dictionary;
}

export function DashboardClient({ goodsData, inflationData, dict }: DashboardClientProps) {
  // Filters State
  const [startYear, setStartYear] = useState<number>(2012);
  const [endYear, setEndYear] = useState<number>(2026);
  const [selectedGoods, setSelectedGoods] = useState<GoodsKey[]>(['eggs', 'bread', 'fuel', 'milk', 'meat']);
  const [selectedMetrics, setSelectedMetrics] = useState<InflationKey[]>([
    'headlineInflation',
    'gdpGrowthRate',
  ]);
  const [compGood, setCompGood] = useState<GoodsKey>('bread');
  const [compMetric, setCompMetric] = useState<InflationKey>('headlineInflation');

  // Available Years Options
  const years = useMemo(() => {
    return goodsData.map((d) => d.year);
  }, [goodsData]);

  const startYearOptions = useMemo(() => {
    return years.filter((y) => y < endYear).map((y) => ({ value: y, label: String(y) }));
  }, [years, endYear]);

  const endYearOptions = useMemo(() => {
    return years.filter((y) => y > startYear).map((y) => ({ value: y, label: String(y) }));
  }, [years, startYear]);

  // Filtered Datasets
  const filteredGoods = useMemo(() => {
    return goodsData.filter((d) => d.year >= startYear && d.year <= endYear);
  }, [goodsData, startYear, endYear]);

  const filteredInflation = useMemo(() => {
    return inflationData.filter((d) => d.year >= startYear && d.year <= endYear);
  }, [inflationData, startYear, endYear]);

  // Calculated Metrics
  const avgInflation = useMemo(() => {
    return calculateAverage(filteredInflation, 'headlineInflation');
  }, [filteredInflation]);

  const peakInflation = useMemo(() => {
    return findMinMax(filteredInflation, 'headlineInflation');
  }, [filteredInflation]);

  const avgGdp = useMemo(() => {
    return calculateAverage(filteredInflation, 'gdpGrowthRate');
  }, [filteredInflation]);

  // General prices change calculator (compiles standard index CAGR)
  const avgGoodsCagr = useMemo(() => {
    let sumCagr = 0;
    const items: GoodsKey[] = ['eggs', 'bread', 'fuel', 'milk', 'meat'];
    const periods = endYear - startYear;

    if (periods <= 0) return 0;

    items.forEach((key) => {
      const startVal = goodsData.find((d) => d.year === startYear)?.[key] || 0;
      const endVal = goodsData.find((d) => d.year === endYear)?.[key] || 0;
      sumCagr += calculateCAGR(startVal, endVal, periods);
    });

    return (sumCagr / items.length) * 100;
  }, [goodsData, startYear, endYear]);

  const toggleGood = (key: GoodsKey) => {
    if (selectedGoods.includes(key)) {
      if (selectedGoods.length > 1) {
        setSelectedGoods(selectedGoods.filter((k) => k !== key));
      }
    } else {
      setSelectedGoods([...selectedGoods, key]);
    }
  };

  const toggleMetric = (key: InflationKey) => {
    if (selectedMetrics.includes(key)) {
      if (selectedMetrics.length > 1) {
        setSelectedMetrics(selectedMetrics.filter((k) => k !== key));
      }
    } else {
      setSelectedMetrics([...selectedMetrics, key]);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. Global Filter Panel */}
      <Card className="glass-panel overflow-hidden border border-border/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 bg-card/10 border-b border-border/20">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              {dict.dashboard.yearRange}
            </span>
            <h2 className="text-lg font-bold text-foreground">
              {startYear} - {endYear}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-28">
              <Select
                value={startYear}
                onChange={(e) => setStartYear(Number(e.target.value))}
                options={startYearOptions}
              />
            </div>
            <span className="text-muted-foreground">→</span>
            <div className="w-28">
              <Select
                value={endYear}
                onChange={(e) => setEndYear(Number(e.target.value))}
                options={endYearOptions}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* 2. Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1 */}
        <Card className="hover:scale-[1.02] duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {dict.metrics.avgInflation}
            </CardTitle>
            <Percent className="w-4 h-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-extrabold tracking-tight text-foreground">
              {formatPercent(avgInflation)}
            </div>
            <CardDescription className="mt-1">
              {startYear}-{endYear} {dict.inflation.headlineInflation}
            </CardDescription>
          </CardContent>
        </Card>

        {/* Metric 2 */}
        <Card className="hover:scale-[1.02] duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {dict.metrics.maxInflation}
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-extrabold tracking-tight text-rose-500">
              {formatPercent(peakInflation.max)}
            </div>
            <CardDescription className="mt-1">
              {dict.charts.year} {peakInflation.maxYear}
            </CardDescription>
          </CardContent>
        </Card>

        {/* Metric 3 */}
        <Card className="hover:scale-[1.02] duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {dict.metrics.gdpGrowth}
            </CardTitle>
            <Award className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-extrabold tracking-tight text-emerald-500">
              {formatPercent(avgGdp)}
            </div>
            <CardDescription className="mt-1">
              {dict.inflation.gdpGrowthRate} ({startYear}-{endYear})
            </CardDescription>
          </CardContent>
        </Card>

        {/* Metric 4 */}
        <Card className="hover:scale-[1.02] duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {dict.metrics.cagrLabel}
            </CardTitle>
            <ShoppingBag className="w-4 h-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-extrabold tracking-tight text-amber-500">
              {formatPercent(avgGoodsCagr)}
            </div>
            <CardDescription className="mt-1">
              {dict.metrics.avgGoodsChange} (YoY)
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* 3. Visualization Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* Chart A: Goods Prices Line Chart */}
        <Card className="border border-border/40">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <CardTitle>{dict.dashboard.goodsPrices}</CardTitle>
                <CardDescription>{dict.charts.priceOverTime}</CardDescription>
              </div>
            </div>
            {/* Commodity Select Toggles */}
            <div className="flex flex-wrap gap-2 mt-4">
              {(['eggs', 'bread', 'fuel', 'milk', 'meat'] as GoodsKey[]).map((key) => {
                const active = selectedGoods.includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => toggleGood(key)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                        : 'bg-card border-border hover:bg-secondary/40 text-muted-foreground'
                    }`}
                  >
                    {dict.goods[key]}
                  </button>
                );
              })}
            </div>
          </CardHeader>
          <CardContent>
            <LineChart data={filteredGoods} selectedGoods={selectedGoods} dict={dict} />
          </CardContent>
        </Card>

        {/* Chart B: Macro Indicators */}
        <Card className="border border-border/40">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <CardTitle>{dict.dashboard.macroInflation}</CardTitle>
                <CardDescription>{dict.charts.inflationOverTime}</CardDescription>
              </div>
            </div>
            {/* Metric Select Toggles */}
            <div className="flex flex-wrap gap-2 mt-4">
              {(['headlineInflation', 'foodInflation', 'energyInflation', 'gdpGrowthRate'] as InflationKey[]).map(
                (key) => {
                  const active = selectedMetrics.includes(key);
                  return (
                    <button
                      key={key}
                      onClick={() => toggleMetric(key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-primary/10 border-primary text-primary'
                          : 'bg-card border-border hover:bg-secondary/40 text-muted-foreground'
                      }`}
                    >
                      {dict.inflation[key]}
                    </button>
                  );
                }
              )}
            </div>
          </CardHeader>
          <CardContent>
            <BarChart data={filteredInflation} selectedMetrics={selectedMetrics} dict={dict} />
          </CardContent>
        </Card>

        {/* Chart C: Correlation Analysis Chart */}
        <Card className="xl:col-span-2 border border-border/40">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <CardTitle>{dict.dashboard.correlationAnalysis}</CardTitle>
                <CardDescription>{dict.dashboard.correlationText}</CardDescription>
              </div>
              
              {/* Dynamic Selectors */}
              <div className="flex items-center gap-3">
                <div className="w-36">
                  <Select
                    value={compGood}
                    onChange={(e) => setCompGood(e.target.value as GoodsKey)}
                    options={([
                      { value: 'eggs', label: dict.goods.eggs },
                      { value: 'bread', label: dict.goods.bread },
                      { value: 'fuel', label: dict.goods.fuel },
                      { value: 'milk', label: dict.goods.milk },
                      { value: 'meat', label: dict.goods.meat },
                    ])}
                  />
                </div>
                <span className="text-muted-foreground text-xs font-bold">vs</span>
                <div className="w-48">
                  <Select
                    value={compMetric}
                    onChange={(e) => setCompMetric(e.target.value as InflationKey)}
                    options={([
                      { value: 'headlineInflation', label: dict.inflation.headlineInflation },
                      { value: 'foodInflation', label: dict.inflation.foodInflation },
                      { value: 'energyInflation', label: dict.inflation.energyInflation },
                      { value: 'gdpGrowthRate', label: dict.inflation.gdpGrowthRate },
                    ])}
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ComparisonChart
              goodsData={filteredGoods}
              inflationData={filteredInflation}
              selectedGood={compGood}
              selectedMetric={compMetric}
              dict={dict}
            />
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
