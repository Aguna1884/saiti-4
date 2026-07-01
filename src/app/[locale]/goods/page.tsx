'use client';

import React from 'react';
import { getDictionary } from '@/lib/i18n/dictionary';
import { Locale } from '@/types/i18n';
import { commodityData, CommodityItem } from '@/lib/data/saiti2Data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { formatGEL } from '@/lib/utils/tailwind';
import { ShoppingBag, TrendingUp, Flame, Coffee, Info, Activity } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default function GoodsPage({ params }: PageProps) {
  const { locale } = React.use(params);
  const currentLocale = (locale === 'en' ? 'en' : 'ka') as Locale;
  const dict = getDictionary(currentLocale);

  const getLocalizedName = (name: string) => {
    if (currentLocale === 'ka') {
      const mapping: Record<string, string> = {
        'Bread (500g)': 'პური (500გრ)',
        'Wheat Flour (1kg)': 'ხორბლის ფქვილი (1კგ)',
        'Rice (1kg)': 'ბრინჯი (1კგ)',
        'Macaroni (1kg)': 'მაკარონი (1კგ)',
        'Petrol (95 Octane 1L)': 'ბენზინი (95 ოქტანი 1ლ)',
        'Diesel (1L)': 'დიზელი (1ლ)',
        'Sunflower Oil (1L)': 'მზესუმზირის ზეთი (1ლ)',
        'Beef (1kg)': 'საქონლის ხორცი (1კგ)',
        'Pork (1kg)': 'ღორის ხორცი (1კგ)',
        'Chicken Fillets (1kg)': 'ქათამი (1კგ)',
        'Eggs (1 Dozen)': 'კვერცხი (12 ცალი)',
        'Local Cheese (1kg)': 'ადგილობრივი ყველი (1კგ)',
        'Milk (1L)': 'რძე (1ლ)',
        'Tomatoes (1kg)': 'პომიდორი (1კგ)',
        'Potatoes (1kg)': 'კარტოფილი (1კგ)',
        'Onions (1kg)': 'ხახვი (1კგ)',
        'Electricity (1 kWh)': 'ელექტროენერგია (1 კვტ.სთ)',
        'Natural Gas (1 m3)': 'გაზი (1 მ3)',
        'Water (1 m3)': 'წყალი (1 მ3)',
      };
      return mapping[name] || name;
    }
    return name;
  };

  const getItemEmoji = (name: string) => {
    const emojis: Record<string, string> = {
      'Bread (500g)': '🍞',
      'Wheat Flour (1kg)': '🌾',
      'Rice (1kg)': '🍚',
      'Macaroni (1kg)': '🍝',
      'Petrol (95 Octane 1L)': '⛽',
      'Diesel (1L)': '🛢️',
      'Sunflower Oil (1L)': '🌻',
      'Beef (1kg)': '🥩',
      'Pork (1kg)': '🥓',
      'Chicken Fillets (1kg)': '🍗',
      'Eggs (1 Dozen)': '🥚',
      'Local Cheese (1kg)': '🧀',
      'Milk (1L)': '🥛',
      'Tomatoes (1kg)': '🍅',
      'Potatoes (1kg)': '🥔',
      'Onions (1kg)': '🧅',
      'Electricity (1 kWh)': '⚡',
      'Natural Gas (1 m3)': '🔥',
      'Water (1 m3)': '💧',
    };
    return emojis[name] || '📦';
  };

  const getCategoryIcon = (category: string) => {
    if (category === 'fuel') return <Flame className="w-5 h-5 text-rose-500" />;
    if (category === 'utility') return <Info className="w-5 h-5 text-blue-500" />;
    return <Coffee className="w-5 h-5 text-amber-500" />;
  };

  // Filter commodity data by category
  const foodItems = commodityData.filter((item) => item.category === 'food');
  const fuelItems = commodityData.filter((item) => item.category === 'fuel');
  const utilityItems = commodityData.filter((item) => item.category === 'utility');

  // Custom Tooltip for Recharts Bar Charts
  const CustomBarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel rounded-xl p-3 shadow-xl border border-border/80 text-xs">
          <p className="font-extrabold text-foreground mb-1">{label}</p>
          <div className="space-y-0.5">
            <p className="text-muted-foreground">
              2012 {currentLocale === 'ka' ? 'ფასი' : 'Price'}:{' '}
              <span className="font-bold text-primary dark:text-primary-light">
                {formatGEL(payload[0].value)}
              </span>
            </p>
            <p className="text-muted-foreground">
              2026 {currentLocale === 'ka' ? 'ფასი' : 'Price'}:{' '}
              <span className="font-bold text-semantic-red">
                {formatGEL(payload[1].value)}
              </span>
            </p>
            <p className="text-semantic-red font-bold mt-1">
              {currentLocale === 'ka' ? 'ზრდა' : 'Increase'}: +
              {(((payload[1].value - payload[0].value) / payload[0].value) * 100).toFixed(1)}%
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  // Helper to map commodities to chart-ready format
  const getChartData = (items: CommodityItem[]) => {
    return items.map((item) => ({
      name: `${getItemEmoji(item.name)} ${getLocalizedName(item.name)}`,
      '2012 Price': item.price2012,
      '2026 Price': item.price2026,
    }));
  };

  // Render Table Component for Parity
  const RenderTable = ({ items }: { items: CommodityItem[] }) => (
    <div className="overflow-x-auto border border-border/30 rounded-2xl bg-card/10">
      <table className="min-w-full divide-y divide-border/20 text-xs">
        <thead>
          <tr className="bg-secondary/40 border-b border-border/20 font-black text-muted-foreground uppercase">
            <th className="px-4 py-3 text-left">{currentLocale === 'ka' ? 'დასახელება' : 'Name'}</th>
            <th className="px-3 py-3 text-center">2012 {currentLocale === 'ka' ? 'ფასი' : 'Price'}</th>
            <th className="px-3 py-3 text-center">2026 {currentLocale === 'ka' ? 'ფასი' : 'Price'}</th>
            <th className="px-4 py-3 text-center">{currentLocale === 'ka' ? 'სხვაობა' : 'Difference'}</th>
            <th className="px-4 py-3 text-center">{currentLocale === 'ka' ? 'ცვლილება %' : 'Change %'}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/10 font-medium">
          {items.map((item) => {
            const diff = item.price2026 - item.price2012;
            const pct = (diff / item.price2012) * 100;
            return (
              <tr key={item.name} className="hover:bg-secondary/10 duration-150">
                <td className="px-4 py-3 text-left font-bold text-foreground">
                  <div className="flex items-center gap-2">
                    <span className="text-base select-none">{getItemEmoji(item.name)}</span>
                    <span>{getLocalizedName(item.name)}</span>
                  </div>
                </td>
                <td className="px-3 py-3 text-center text-muted-foreground">
                  {formatGEL(item.price2012)}
                </td>
                <td className="px-3 py-3 text-center text-foreground font-extrabold">
                  {formatGEL(item.price2026)}
                </td>
                <td className="px-4 py-3 text-center text-semantic-red font-bold">
                  +{formatGEL(diff)}
                </td>
                <td className="px-4 py-3 text-center text-semantic-red font-black">
                  +{pct.toFixed(1)}%
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-amber-500" />
          {currentLocale === 'ka' ? 'სამომხმარებლო საქონლის ფასები' : 'Consumer Goods Prices'}
        </h1>
        <p className="text-sm text-muted-foreground">
          {currentLocale === 'ka'
            ? 'სამომხმარებლო პროდუქტებისა და ტარიფების ფასების სხვაობა 2012 და 2026 წლებს შორის'
            : 'Outright price differences and percentage change of commodities between 2012 and 2026'}
        </p>
      </div>

      {/* SECTION 1: საწვავი (Fuel) */}
      <Card className="border border-border/40 overflow-hidden bg-card/50 backdrop-blur-sm shadow-xl">
        <CardHeader className="pb-4 border-b border-border/20 bg-gradient-to-r from-rose-500/5 to-transparent">
          <CardTitle className="flex items-center gap-2 text-lg">
            {getCategoryIcon('fuel')}
            {currentLocale === 'ka' ? 'საწვავი' : 'Fuel Prices'}
          </CardTitle>
          <CardDescription>
            {currentLocale === 'ka'
              ? 'საწვავის პროდუქტების საცალო ფასები და ზრდის დინამიკა (2012-2026)'
              : 'Retail prices and growth trends of petroleum products (2012-2026)'}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Table Component */}
            <div className="lg:col-span-7">
              <RenderTable items={fuelItems} />
            </div>
            
            {/* Graph Component */}
            <div className="lg:col-span-5 h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={getChartData(fuelItems)}
                  margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.15} />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} tickFormatter={(v) => `₾${v}`} />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                  
                  <Bar dataKey="2012 Price" name="2012 ფასი" fill="var(--color-primary-light, #3b82f6)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="2026 Price" name="2026 ფასი" fill="var(--color-semantic-red, #dc2626)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SECTION 2: კომუნალურები (Utilities) */}
      <Card className="border border-border/40 overflow-hidden bg-card/50 backdrop-blur-sm shadow-xl">
        <CardHeader className="pb-4 border-b border-border/20 bg-gradient-to-r from-blue-500/5 to-transparent">
          <CardTitle className="flex items-center gap-2 text-lg">
            {getCategoryIcon('utility')}
            {currentLocale === 'ka' ? 'კომუნალურები' : 'Utility Rates'}
          </CardTitle>
          <CardDescription>
            {currentLocale === 'ka'
              ? 'საკომუნიკაციო და ენერგეტიკული ტარიფების ცვლილება თბილისში (2012-2026)'
              : 'Fluctuations in electricity, natural gas, and water rates in Tbilisi (2012-2026)'}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Table Component */}
            <div className="lg:col-span-7">
              <RenderTable items={utilityItems} />
            </div>
            
            {/* Graph Component */}
            <div className="lg:col-span-5 h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={getChartData(utilityItems)}
                  margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.15} />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} tickFormatter={(v) => `₾${v}`} />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                  
                  <Bar dataKey="2012 Price" name="2012 ფასი" fill="var(--color-primary-light, #3b82f6)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="2026 Price" name="2026 ფასი" fill="var(--color-semantic-red, #dc2626)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SECTION 3: სურსათი (Food Commodities) */}
      <Card className="border border-border/40 overflow-hidden bg-card/50 backdrop-blur-sm shadow-xl">
        <CardHeader className="pb-4 border-b border-border/20 bg-gradient-to-r from-amber-500/5 to-transparent">
          <CardTitle className="flex items-center gap-2 text-lg">
            {getCategoryIcon('food')}
            {currentLocale === 'ka' ? 'სურსათი (სასურსათო საქონელი)' : 'Food Commodities'}
          </CardTitle>
          <CardDescription>
            {currentLocale === 'ka'
              ? 'ძირითადი სასურსათო პროდუქტების საცალო ფასები 2012 და 2026 წლებში'
              : 'Retail price adjustments of essential food commodities between 2012 and 2026'}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            {/* Table Component */}
            <div className="xl:col-span-7">
              <RenderTable items={foodItems} />
            </div>
            
            {/* Graph Component */}
            <div className="xl:col-span-5 h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={getChartData(foodItems)}
                  layout="vertical"
                  margin={{ top: 10, right: 10, left: 15, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.15} />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} tickFormatter={(v) => `₾${v}`} />
                  <YAxis dataKey="name" type="category" stroke="var(--muted-foreground)" fontSize={9} tickLine={false} width={80} />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                  
                  <Bar dataKey="2012 Price" name="2012 ფასი" fill="var(--color-primary-light, #3b82f6)" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="2026 Price" name="2026 ფასი" fill="var(--color-semantic-red, #dc2626)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
