'use client';

import React, { useState } from 'react';
import {
  commodityData,
  migrationData,
  extendedMacroData,
  societalData,
  georgiaMinistriesBudget,
  governmentSalaries,
  citizenshipByNationalityData,
  citizenshipRevocationData,
  citizenshipYearlyData,
  censusPopulationData,
  citizenshipCountryYearlyData,
  abandonedVillagesData,
  ExtendedMacroItem,
  SocietalItem,
  CitizenshipNationalityRow,
  CitizenshipRevocationRow,
  CitizenshipYearlyTrend,
  CensusRegionPopulation,
  CitizenshipCountryYearlyData,
  AbandonedVillageInfo,
} from '@/lib/data/saiti2Data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from 'recharts';

interface ExtendedStatsPanelProps {
  currentLocale: 'ka' | 'en';
}

type TabCategory =
  | 'economy'
  | 'society'
  | 'migration'
  | 'food'
  | 'fuel'
  | 'utilities'
  | 'pension'
  | 'health'
  | 'education'
  | 'ministries'
  | 'salaries'; // Added salaries tab category!

export function ExtendedStatsPanel({ currentLocale }: ExtendedStatsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabCategory>('economy');
  const [activeMigrationSubTab, setActiveMigrationSubTab] = useState<'general' | 'citizenship' | 'revocation' | 'crisis'>('general');
  const [selectedAnalysisCountry, setSelectedAnalysisCountry] = useState<string>('Russian Federation');

  const tabs = [
    { id: 'economy', ka: 'ეკონომიკა', en: 'Economy' },
    { id: 'society', ka: 'საზოგადოება', en: 'Society' },
    { id: 'migration', ka: 'მიგრაცია', en: 'Migration' },
    { id: 'food', ka: 'სურსათი', en: 'Food' },
    { id: 'fuel', ka: 'საწვავი', en: 'Fuel' },
    { id: 'utilities', ka: 'კომუნალურები', en: 'Utilities' },
    { id: 'pension', ka: 'პენსია', en: 'Pension' },
    { id: 'health', ka: 'ჯანდაცვა', en: 'Health' },
    { id: 'education', ka: 'განათლება', en: 'Education' },
    { id: 'ministries', ka: 'ბიუჯეტები', en: 'Budgets' },
    { id: 'salaries', ka: 'სახელმწიფო ხელფასები', en: 'Gov Salaries' }
  ];

  // Helper to extract numeric values from strings for change calculation
  const calculateChange = (val12: string | number, val26: string | number): string => {
    if (typeof val12 === 'number' && typeof val26 === 'number') {
      const pct = ((val26 - val12) / val12) * 100;
      return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
    }
    
    const extractNum = (str: string | number): number => {
      if (typeof str === 'number') return str;
      if (!str) return 0;
      const clean = str.replace(/,/g, '');
      const match = clean.match(/[-+]?[0-9]*\.?[0-9]+/);
      return match ? parseFloat(match[0]) : 0;
    };

    let v12 = extractNum(val12);
    let v26 = extractNum(val26);

    // Special defense funding fix: 735M -> 1.5B (1500)
    if (String(val12).includes('735') && String(val12).includes('M') && String(val26).includes('1.5') && String(val26).includes('B')) {
      v12 = 735;
      v26 = 1500;
    }

    if (v12 === 0) return '0.0%';
    const pct = ((v26 - v12) / v12) * 100;
    return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
  };

  // Helper for item emojis
  const getEmoji = (nameOrId: string): string => {
    const emojiMap: Record<string, string> = {
      basic_pension: '👵',
      total_convicts: '⛓️',
      total_external_debt: '💸',
      debt_per_capita: '👤',
      government_internal_debt: '🏛️',
      emptied_villages: '🏚️',
      defense_funding: '🛡️',
      eu_aid_subsidies: '🇪🇺',
      school_students: '🎒',
      live_births: '👶',
      deaths: '⚰️',
      marriages: '💍',
      social_subsistence_recipients: '🤝',
      absolute_poverty_line: '📉',
      police_officers: '👮',
      state_budget_expenditures: '💰',
      public_sector_employees: '💼',
      crime_clearance_rate: '🔍',
      Immigrants: '✈️',
      Emigrants: '💼',
      'Citizenship Granted to Russians': '🛂',
      'Bread (500g)': '🍞',
      'Wheat Flour (1kg)': '🌾',
      'Rice (1kg)': '🍚',
      'Macaroni (1kg)': '🍝',
      'Petrol (95 Octane 1L)': '⛽',
      'Diesel (1L)': '⛽',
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
      'Water (1 m3)': '💧'
    };
    return emojiMap[nameOrId] || '📦';
  };

  // Filter items based on active tab
  const getFilteredData = () => {
    const locale = currentLocale;
    switch (activeTab) {
      case 'economy':
        return extendedMacroData.map((item) => ({
          id: item.id,
          name: locale === 'ka' ? item.name_ka : item.name_en,
          val12: locale === 'ka' ? String(item.value2012_ka) : String(item.value2012_en),
          val26: locale === 'ka' ? String(item.value2026_ka) : String(item.value2026_en),
          change: calculateChange(item.value2012_en, item.value2026_en),
          trend: item.trend,
          emoji: getEmoji(item.id)
        }));
      case 'society':
        return societalData.map((item) => ({
          id: item.id,
          name: locale === 'ka' ? item.name_ka : item.name_en,
          val12: locale === 'ka' ? String(item.value2012_ka) : String(item.value2012_en),
          val26: locale === 'ka' ? String(item.value2026_ka) : String(item.value2026_en),
          change: calculateChange(item.value2012_en, item.value2026_en),
          trend: item.trend,
          emoji: getEmoji(item.id)
        }));
      case 'migration':
        return migrationData.map((item) => {
          const pct = ((item.amount2013_2026 - item.amount2003_2012) / item.amount2003_2012) * 100;
          return {
            id: item.name,
            name: locale === 'ka'
              ? (item.name === 'Immigrants' ? 'იმიგრანტები' : 'ემიგრანტები')
              : item.name,
            val12: item.amount2003_2012.toLocaleString() + (locale === 'ka' ? ' ადამიანი' : ' People'),
            val26: item.amount2013_2026.toLocaleString() + (locale === 'ka' ? ' ადამიანი' : ' People'),
            change: `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`,
            trend: pct >= 0 ? 'neutral' : 'negative' as const,
            emoji: getEmoji(item.name)
          };
        });
      case 'food':
        return commodityData
          .filter((item) => item.category === 'food')
          .map((item) => {
            const pct = ((item.price2026 - item.price2012) / item.price2012) * 100;
            return {
              id: item.name,
              name: locale === 'ka' ? item.name.replace('Bread (500g)', 'პური (500გრ)').replace('Wheat Flour (1kg)', 'ხორბლის ფქვილი (1კგ)').replace('Rice (1kg)', 'ბრინჯი (1კგ)').replace('Macaroni (1kg)', 'მაკარონი (1კგ)').replace('Sunflower Oil (1L)', 'მზესუმზირის ზეთი (1ლ)').replace('Beef (1kg)', 'საქონლის ხორცი (1კგ)').replace('Pork (1kg)', 'ღორის ხორცი (1კგ)').replace('Chicken Fillets (1kg)', 'ქათამი (1კგ)').replace('Eggs (1 Dozen)', 'კვერცხი (12 ცალი)').replace('Local Cheese (1kg)', 'ადგილობრივი ყველი (1კგ)').replace('Milk (1L)', 'რძე (1ლ)').replace('Tomatoes (1kg)', 'პომიდორი (1კგ)').replace('Potatoes (1kg)', 'კარტოფილი (1კგ)').replace('Onions (1kg)', 'ხახვი (1კგ)') : item.name,
              val12: `₾${item.price2012.toFixed(2)}`,
              val26: `₾${item.price2026.toFixed(2)}`,
              change: `+${pct.toFixed(1)}%`,
              trend: 'negative' as const,
              emoji: getEmoji(item.name)
            };
          });
      case 'fuel':
        return commodityData
          .filter((item) => item.category === 'fuel')
          .map((item) => {
            const pct = ((item.price2026 - item.price2012) / item.price2012) * 100;
            return {
              id: item.name,
              name: locale === 'ka' ? item.name.replace('Petrol (95 Octane 1L)', 'ბენზინი (95 ოქტანი 1ლ)').replace('Diesel (1L)', 'დიზელი (1ლ)') : item.name,
              val12: `₾${item.price2012.toFixed(2)}`,
              val26: `₾${item.price2026.toFixed(2)}`,
              change: `+${pct.toFixed(1)}%`,
              trend: 'negative' as const,
              emoji: getEmoji(item.name)
            };
          });
      case 'utilities':
        return commodityData
          .filter((item) => item.category === 'utility')
          .map((item) => {
            const pct = ((item.price2026 - item.price2012) / item.price2012) * 100;
            return {
              id: item.name,
              name: locale === 'ka' ? item.name.replace('Electricity (1 kWh)', 'ელექტროენერგია (1 კვტ.სთ)').replace('Natural Gas (1 m3)', 'გაზი (1 მ3)').replace('Water (1 m3)', 'წყალი (1 მ3)') : item.name,
              val12: `₾${item.price2012.toFixed(2)}`,
              val26: `₾${item.price2026.toFixed(2)}`,
              change: `+${pct.toFixed(1)}%`,
              trend: 'negative' as const,
              emoji: getEmoji(item.name)
            };
          });
      case 'pension':
        const pensionIds = ['basic_pension', 'social_subsistence_recipients', 'absolute_poverty_line'];
        return [...extendedMacroData, ...societalData]
          .filter((item) => pensionIds.includes(item.id))
          .map((item) => ({
            id: item.id,
            name: locale === 'ka' ? item.name_ka : item.name_en,
            val12: locale === 'ka' ? String(item.value2012_ka) : String(item.value2012_en),
            val26: locale === 'ka' ? String(item.value2026_ka) : String(item.value2026_en),
            change: calculateChange(item.value2012_en, item.value2026_en),
            trend: item.trend,
            emoji: getEmoji(item.id)
          }));
      case 'health':
        const healthIds = ['live_births', 'deaths', 'marriages'];
        return societalData
          .filter((item) => healthIds.includes(item.id))
          .map((item) => ({
            id: item.id,
            name: locale === 'ka' ? item.name_ka : item.name_en,
            val12: locale === 'ka' ? String(item.value2012_ka) : String(item.value2012_en),
            val26: locale === 'ka' ? String(item.value2026_ka) : String(item.value2026_en),
            change: calculateChange(item.value2012_en, item.value2026_en),
            trend: item.trend,
            emoji: getEmoji(item.id)
          }));
      case 'education':
        const eduIds = ['school_students', 'public_sector_employees', 'police_officers'];
        return societalData
          .filter((item) => eduIds.includes(item.id))
          .map((item) => ({
            id: item.id,
            name: locale === 'ka' ? item.name_ka : item.name_en,
            val12: locale === 'ka' ? String(item.value2012_ka) : String(item.value2012_en),
            val26: locale === 'ka' ? String(item.value2026_ka) : String(item.value2026_en),
            change: calculateChange(item.value2012_en, item.value2026_en),
            trend: item.trend,
            emoji: getEmoji(item.id)
          }));
      default:
        return [];
    }
  };

  const getTrendColor = (trend: string) => {
    if (trend === 'positive') return 'text-semantic-green';
    if (trend === 'negative') return 'text-semantic-red';
    return 'text-muted-foreground';
  };

  return (
    <Card className="border border-border/40 w-full overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent pb-4">
        <CardTitle className="text-lg font-black tracking-tight">
          {currentLocale === 'ka' ? 'სტატისტიკა კატეგორიების მიხედვით' : 'Statistics by Category'}
        </CardTitle>
        <CardDescription>
          {currentLocale === 'ka'
            ? 'საქართველოს ეკონომიკური და სოციალური მაჩვენებლების სრული დინამიკა (2012-2026)'
            : 'Socio-economic indicators comparing baseline 2012 vs current 2026 limits'}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-6">
        {/* Horizontal Category Selector */}
        <div className="flex flex-wrap gap-2 pb-2 border-b border-border/20">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab(tab.id as TabCategory)}
              className="text-xs font-bold rounded-xl"
            >
              {currentLocale === 'ka' ? tab.ka : tab.en}
            </Button>
          ))}
        </div>

        {/* Content Render */}
        {activeTab === 'ministries' ? (
          <div className="overflow-x-auto w-full border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm">
            <table className="min-w-full divide-y divide-border/20 text-xs">
              <thead className="bg-secondary/40">
                <tr>
                  <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? 'სამინისტრო / უწყება' : 'Ministry / Department'}
                  </th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? 'ბაზისი' : 'Baseline'}
                  </th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">2023</th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">2024</th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">2025</th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">2026</th>
                  <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? 'შენიშვნა' : 'Note'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10 font-medium">
                {georgiaMinistriesBudget.map((row) => (
                  <tr
                    key={row.id}
                    className={`hover:bg-secondary/20 duration-150 ${
                      row.id === 'total_expenditures' ? 'bg-secondary/50 font-extrabold' : ''
                    }`}
                  >
                    <td className="px-4 py-3 text-left font-bold text-foreground">
                      {currentLocale === 'ka' ? row.name_ka : row.name_en}
                    </td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{row.valBaseline}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{row.val2023}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{row.val2024}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{row.val2025}</td>
                    <td className="px-3 py-3 text-center font-black text-primary dark:text-primary-light">
                      {row.val2026}
                    </td>
                    <td className="px-4 py-3 text-left text-[11px] text-muted-foreground leading-snug">
                      {currentLocale === 'ka' ? row.note_ka : row.note_en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : activeTab === 'salaries' ? (
          <div className="overflow-x-auto w-full border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm">
            <table className="min-w-full divide-y divide-border/20 text-xs">
              <thead className="bg-secondary/40">
                <tr>
                  <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? 'თანამდებობა' : 'Position / Title'}
                  </th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">2012</th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">2013-2024</th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">2025</th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">2026</th>
                  <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? 'შენიშვნა' : 'Note'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10 font-medium">
                {governmentSalaries.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-secondary/20 duration-150"
                  >
                    <td className="px-4 py-3 text-left font-bold text-foreground">
                      {currentLocale === 'ka' ? row.position_ka : row.position_en}
                    </td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{row.val2012}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{row.val2013_2024}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{row.val2025}</td>
                    <td className="px-3 py-3 text-center font-black text-primary dark:text-primary-light">
                      {row.val2026}
                    </td>
                    <td className="px-4 py-3 text-left text-[11px] text-muted-foreground leading-snug">
                      {currentLocale === 'ka' ? row.note_ka : row.note_en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : activeTab === 'migration' ? (
          <div className="space-y-6 animate-fade-in">
            {/* Sub-tab Navigation */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-border/20">
              <Button
                variant={activeMigrationSubTab === 'general' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setActiveMigrationSubTab('general')}
                className="text-xs font-bold"
              >
                {currentLocale === 'ka' ? '📈 სასაზღვრო მიგრაცია & მოსახლეობა' : '📈 Migration & Population'}
              </Button>
              <Button
                variant={activeMigrationSubTab === 'citizenship' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setActiveMigrationSubTab('citizenship')}
                className="text-xs font-bold"
              >
                {currentLocale === 'ka' ? '🛂 მოქალაქეობის მინიჭება' : '🛂 Citizenship Acquisition'}
              </Button>
              <Button
                variant={activeMigrationSubTab === 'revocation' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setActiveMigrationSubTab('revocation')}
                className="text-xs font-bold"
              >
                {currentLocale === 'ka' ? '❌ მოქალაქეობის შეწყვეტა' : '❌ Citizenship Revocation'}
              </Button>
              <Button
                variant={activeMigrationSubTab === 'crisis' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setActiveMigrationSubTab('crisis')}
                className="text-xs font-bold"
              >
                {currentLocale === 'ka' ? '🏚️ დაცლილი სოფლები & კრიზისი' : '🏚️ Empty Villages & Crisis'}
              </Button>
            </div>

            {activeMigrationSubTab === 'general' && (
              <div className="space-y-6">
                {/* General Border Crossings (2003-2012 vs 2013-2026) */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-primary uppercase tracking-wider">
                    {currentLocale === 'ka' ? 'სასაზღვრო მიგრაციის მაჩვენებლები (საქსტატი)' : 'Border Crossings Statistics (Geostat)'}
                  </h4>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Table */}
                    <div className="overflow-x-auto w-full border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm h-fit">
                      <table className="min-w-full divide-y divide-border/20 text-xs">
                        <thead className="bg-secondary/40">
                          <tr>
                            <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? 'მაჩვენებელი / დასახელება' : 'Indicator / Item'}
                            </th>
                            <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? '2003–2012 ეპოქა' : '2003–2012 Epoch'}
                            </th>
                            <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? '2013–2026 ეპოქა' : '2013–2026 Epoch'}
                            </th>
                            <th className="px-4 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? 'ცვლილება' : 'Calculated Change'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/10 font-medium">
                          {getFilteredData().map((item) => (
                            <tr key={item.id} className="hover:bg-secondary/20 duration-150">
                              <td className="px-4 py-3 text-left flex items-center space-x-3.5">
                                <span className="text-base select-none">{item.emoji}</span>
                                <span className="font-bold text-foreground">{item.name}</span>
                              </td>
                              <td className="px-3 py-3 text-center text-muted-foreground">{item.val12}</td>
                              <td className="px-3 py-3 text-center text-foreground font-semibold">{item.val26}</td>
                              <td className={`px-4 py-3 text-center font-extrabold ${getTrendColor(item.trend)}`}>
                                {item.change}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Chart Card */}
                    <Card className="border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm p-4">
                      <CardHeader className="p-0 pb-4">
                        <CardTitle className="text-sm font-bold text-foreground">
                          {currentLocale === 'ka' ? 'მიგრაციის შედარებითი ანალიზი' : 'Migration Comparison Chart'}
                        </CardTitle>
                        <CardDescription className="text-xs">
                          {currentLocale === 'ka' ? 'იმიგრანტები და ემიგრანტები: 2003–2012 vs 2013–2026' : 'Immigrants vs Emigrants: 2003–2012 vs 2013–2026'}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0 h-[200px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={getFilteredData().map((item) => {
                              const extractNum = (str: string): number => {
                                const clean = str.replace(/[^0-9]/g, '');
                                return clean ? parseInt(clean) : 0;
                              };
                              return {
                                name: item.name,
                                '2003-2012': extractNum(item.val12),
                                '2013-2026': extractNum(item.val26)
                              };
                            })}
                            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.2} />
                            <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
                            <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '11px', color: 'var(--foreground)' }} />
                            <Legend wrapperStyle={{ fontSize: '10px' }} />
                            <Bar dataKey="2003-2012" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={30} />
                            <Bar dataKey="2013-2026" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={30} />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* 2014 vs 2024 Population Dynamics (Censuses) */}
                <div id="regions" className="space-y-3 pt-4 border-t border-border/20 scroll-mt-20">
                  <h4 className="text-xs font-black text-primary uppercase tracking-wider">
                    {currentLocale === 'ka' ? 'მოსახლეობის დინამიკა რეგიონებში (2014 vs 2024 აღწერები)' : 'Regional Population Dynamics (2014 vs 2024 Censuses)'}
                  </h4>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Table */}
                    <div className="overflow-x-auto w-full border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm h-[260px]">
                      <table className="min-w-full divide-y divide-border/20 text-xs">
                        <thead className="bg-secondary/40 sticky top-0 z-10">
                          <tr>
                            <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? 'რეგიონი / მუნიციპალიტეტი' : 'Region / Municipality'}
                            </th>
                            <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? '2014 წელი' : '2014 Census'}
                            </th>
                            <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? '2024 წელი' : '2024 Census'}
                            </th>
                            <th className="px-4 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? 'ცვლილება' : 'Calculated Change'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/10 font-medium">
                          {censusPopulationData.map((row) => (
                            <tr key={row.region_en} className="hover:bg-secondary/20 duration-150">
                              <td className="px-4 py-2.5 text-left font-bold text-foreground">
                                {currentLocale === 'ka' ? row.region_ka : row.region_en}
                              </td>
                              <td className="px-3 py-2.5 text-center text-muted-foreground">{row.pop2014.toLocaleString()}</td>
                              <td className="px-3 py-2.5 text-center text-foreground font-semibold">{row.pop2024.toLocaleString()}</td>
                              <td className={`px-4 py-2.5 text-center font-extrabold ${row.changePct >= 0 ? 'text-semantic-green' : 'text-semantic-red'}`}>
                                {row.changePct >= 0 ? `+${row.changePct}%` : `${row.changePct}%`}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Chart Card */}
                    <Card className="border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm p-4 h-[260px]">
                      <CardHeader className="p-0 pb-4">
                        <CardTitle className="text-sm font-bold text-foreground">
                          {currentLocale === 'ka' ? 'მოსახლეობის ცვლილება რეგიონებში' : 'Regional Population Comparison'}
                        </CardTitle>
                        <CardDescription className="text-xs">
                          {currentLocale === 'ka' ? 'საქსტატის საყოველთაო აღწერები: 2014 vs 2024' : 'General Population Censuses: 2014 vs 2024'}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0 h-[170px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={censusPopulationData.map((row) => ({
                              name: currentLocale === 'ka' ? (row.region_ka.length > 10 ? row.region_ka.substring(0, 10) + '..' : row.region_ka) : row.region_en,
                              '2014': row.pop2014,
                              '2024': row.pop2024
                            }))}
                            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.2} />
                            <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={9} tickLine={false} axisLine={false} />
                            <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
                            <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '11px', color: 'var(--foreground)' }} />
                            <Legend wrapperStyle={{ fontSize: '10px' }} />
                            <Bar dataKey="2014" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={20} />
                            <Bar dataKey="2024" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={20} />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Emigration Shock Narrative Card */}
                <Card className="border border-red-500/20 rounded-2xl bg-red-500/5 backdrop-blur-sm p-4 w-full">
                  <div className="flex items-start space-x-3.5">
                    <span className="text-2xl select-none">🚨</span>
                    <div className="space-y-1">
                      <h5 className="text-sm font-bold text-red-500">
                        {currentLocale === 'ka' ? 'დემოგრაფიული შოკი: 2023 წლის ემიგრაციის აფეთქება' : 'Demographic Shock: 2023 Emigration Exodus'}
                      </h5>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {currentLocale === 'ka' 
                          ? '2023 წელს საქართველოს მოქალაქეების ემიგრაციამ რეკორდულ 163,140 ადამიანს მიაღწია. ამ კრიტიკული გადინების 89%-ს შეადგენდნენ ახალგაზრდები და ბავშვები (0-19 წლის ასაკობრივი ჯგუფი - 63,567 პირი), მათგან 35,000-ზე მეტი 10-14 წლის ასაკის ბავშვი იყო. ეს მიუთითებს ოჯახების სრული შემადგენლობით ქვეყნიდან მასობრივ გადინებაზე.'
                          : 'In 2023, emigration of Georgian nationals peaked at an unprecedented 163,140 individuals. Alarmingly, 89% of this net out-migration was driven by children and youth (0–19 age group - 63,567 individuals), with over 35,000 aged between 10 and 14. This highlights a critical shift from individual labor migration to wholesale family relocation.'}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeMigrationSubTab === 'citizenship' && (
              <div className="space-y-6 animate-fade-in">
                {/* Epoch Comparison */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-primary uppercase tracking-wider">
                    {currentLocale === 'ka' ? 'მოქალაქეობის მინიჭება ყოფილი მოქალაქეობის მიხედვით (ეპოქების შედარება)' : 'Citizenship Acquisition by Country of Origin (Epoch Comparison)'}
                  </h4>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Table */}
                    <div className="overflow-x-auto w-full border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm h-[320px]">
                      <table className="min-w-full divide-y divide-border/20 text-xs">
                        <thead className="bg-secondary/40 sticky top-0 z-10">
                          <tr>
                            <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? 'ყოფილი მოქალაქეობა' : 'Former Nationality'}
                            </th>
                            <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? '2003–2012 ეპოქა' : '2003–2012 Epoch'}
                            </th>
                            <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? '2013–2026 ეპოქა' : '2013–2026 Epoch'}
                            </th>
                            <th className="px-4 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? 'ცვლილება' : 'Calculated Change'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/10 font-medium">
                          {citizenshipByNationalityData.map((row) => {
                            const hasEpoch1 = row.val2003_2012 > 0;
                            const hasEpoch2 = row.val2013_2026 > 0;
                            let changeStr: string;
                            let trendColor: string;
                            if (!hasEpoch1 || !hasEpoch2) {
                              // Cannot compute % change when one epoch has no data
                              changeStr = '—';
                              trendColor = 'text-muted-foreground';
                            } else {
                              const pct = ((row.val2013_2026 - row.val2003_2012) / row.val2003_2012) * 100;
                              changeStr = `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
                              // For Russia/Ukraine/Armenia/Other: a drop is "good" (less dominance), a rise is "bad"
                              const invertedSentiment = row.country_en === 'Russian Federation' || row.country_en === 'Other Countries';
                              trendColor = invertedSentiment
                                ? (pct <= 0 ? 'text-semantic-green' : 'text-semantic-red')
                                : (pct >= 0 ? 'text-semantic-green' : 'text-semantic-red');
                            }
                            return (
                              <tr key={row.country_en} className="hover:bg-secondary/20 duration-150">
                                <td className="px-4 py-2.5 text-left flex items-center space-x-3.5">
                                  <span className="text-base select-none">{row.emoji}</span>
                                  <span className="font-bold text-foreground">
                                    {currentLocale === 'ka' ? row.country_ka : row.country_en}
                                  </span>
                                </td>
                                <td className="px-3 py-2.5 text-center text-muted-foreground">
                                  {hasEpoch1 ? row.val2003_2012.toLocaleString() : <span className="text-muted-foreground/50 italic text-[10px]">N/A</span>}
                                </td>
                                <td className="px-3 py-2.5 text-center text-foreground font-semibold">
                                  {hasEpoch2 ? row.val2013_2026.toLocaleString() : <span className="text-muted-foreground/50 italic text-[10px]">N/A</span>}
                                </td>
                                <td className={`px-4 py-2.5 text-center font-extrabold ${trendColor}`}>
                                  {changeStr}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {/* Chart Card */}
                    <Card className="border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm p-4 h-[320px]">
                      <CardHeader className="p-0 pb-4">
                        <CardTitle className="text-sm font-bold text-foreground">
                          {currentLocale === 'ka' ? 'მოქალაქეობის მინიჭების გრაფიკი' : 'Citizenship Grants Chart'}
                        </CardTitle>
                        <CardDescription className="text-xs">
                          {currentLocale === 'ka' ? 'გაცემული მოქალაქეობა ქვეყნების მიხედვით: 2003–2012 vs 2013–2026' : 'Citizenship Grants by Nationality: 2003–2012 vs 2013–2026'}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0 h-[230px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={citizenshipByNationalityData.map((row) => ({
                              name: currentLocale === 'ka' ? (row.country_ka.length > 10 ? row.country_ka.substring(0, 10) + '..' : row.country_ka) : row.country_en,
                              '2003-2012': row.val2003_2012,
                              '2013-2026': row.val2013_2026
                            }))}
                            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.2} />
                            <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
                            <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '11px', color: 'var(--foreground)' }} />
                            <Legend wrapperStyle={{ fontSize: '10px' }} />
                            <Bar dataKey="2003-2012" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={20} />
                            <Bar dataKey="2013-2026" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={20} />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Country Analyzer Selector & AreaChart */}
                <div className="space-y-3 pt-4 border-t border-border/20">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <h4 className="text-xs font-black text-primary uppercase tracking-wider">
                      {currentLocale === 'ka' ? 'ქვეყნების წლიური ანალიზატორი (2015–2025)' : 'Country Yearly Trend Analyzer (2015–2025)'}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] text-muted-foreground font-medium">
                        {currentLocale === 'ka' ? 'აირჩიეთ ქვეყანა:' : 'Select Country:'}
                      </span>
                      <select
                        value={selectedAnalysisCountry}
                        onChange={(e) => setSelectedAnalysisCountry(e.target.value)}
                        className="bg-background border border-border/40 rounded-xl px-2.5 py-1 text-xs font-bold text-foreground outline-none cursor-pointer hover:border-primary duration-150"
                      >
                        {citizenshipCountryYearlyData.map((c) => (
                          <option key={c.country_en} value={c.country_en}>
                            {c.emoji} {currentLocale === 'ka' ? c.country_ka : c.country_en}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <Card className="border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm p-4 w-full">
                    <CardHeader className="p-0 pb-4">
                      <CardTitle className="text-sm font-bold text-foreground flex items-center space-x-2">
                        <span>{citizenshipCountryYearlyData.find(c => c.country_en === selectedAnalysisCountry)?.emoji}</span>
                        <span>
                          {currentLocale === 'ka' 
                            ? `${citizenshipCountryYearlyData.find(c => c.country_en === selectedAnalysisCountry)?.country_ka}-დან მოქალაქეობის მიღების დინამიკა`
                            : `Citizenship Acquisition Trend for ${citizenshipCountryYearlyData.find(c => c.country_en === selectedAnalysisCountry)?.country_en}`}
                        </span>
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {currentLocale === 'ka' ? 'წლიური ნატურალიზაცია: 2015 - 2025' : 'Annual naturalizations: 2015 - 2025'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 h-[220px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={Object.entries(
                            citizenshipCountryYearlyData.find(c => c.country_en === selectedAnalysisCountry)?.yearly || {}
                          ).map(([year, val]) => ({ year: parseInt(year), value: val }))}
                          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="colorCountryVal" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.2} />
                          <XAxis dataKey="year" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                          <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                          <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '11px', color: 'var(--foreground)' }} />
                          <Area type="monotone" dataKey="value" name={currentLocale === 'ka' ? 'მინიჭებული მოქალაქეობა' : 'Acquired Citizenship'} stroke="#3b82f6" fillOpacity={1} fill="url(#colorCountryVal)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeMigrationSubTab === 'revocation' && (
              <div className="space-y-6 animate-fade-in">
                {/* 2025 Revocation stats */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-primary uppercase tracking-wider">
                    {currentLocale === 'ka' ? 'მოქალაქეობის შეწყვეტა (2025 წლის მონაცემები)' : 'Citizenship Revocation (2025 Data)'}
                  </h4>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Table */}
                    <div className="overflow-x-auto w-full border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm h-fit">
                      <table className="min-w-full divide-y divide-border/20 text-xs">
                        <thead className="bg-secondary/40">
                          <tr>
                            <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? 'ახალი მოქალაქეობის ქვეყანა' : 'Country of New Allegiance'}
                            </th>
                            <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                              {currentLocale === 'ka' ? 'შეწყვეტის რაოდენობა' : 'Revocations Count'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/10 font-medium">
                          {citizenshipRevocationData.map((row) => (
                            <tr key={row.country_en} className="hover:bg-secondary/20 duration-150">
                              <td className="px-4 py-3 text-left flex items-center space-x-3.5">
                                <span className="text-base select-none">{row.emoji}</span>
                                <span className="font-bold text-foreground">
                                  {currentLocale === 'ka' ? row.country_ka : row.country_en}
                                </span>
                              </td>
                              <td className="px-3 py-3 text-center text-rose-500 font-bold">
                                {row.count.toLocaleString() + (currentLocale === 'ka' ? ' პირი' : ' Persons')}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Chart Card */}
                    <Card className="border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm p-4">
                      <CardHeader className="p-0 pb-4">
                        <CardTitle className="text-sm font-bold text-foreground">
                          {currentLocale === 'ka' ? 'მოქალაქეობის შეწყვეტის გრაფიკი' : 'Citizenship Revocation Chart'}
                        </CardTitle>
                        <CardDescription className="text-xs">
                          {currentLocale === 'ka' ? 'შეწყვეტილი მოქალაქეობა ქვეყნების მიხედვით (2025)' : 'Citizenship Revocations by Destination Country (2025)'}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0 h-[150px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={citizenshipRevocationData.map((row) => ({
                              name: currentLocale === 'ka' ? (row.country_ka.length > 10 ? row.country_ka.substring(0, 10) + '..' : row.country_ka) : row.country_en,
                              'Revocations': row.count
                            }))}
                            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.2} />
                            <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '11px', color: 'var(--foreground)' }} />
                            <Bar dataKey="Revocations" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={25} />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Timeline Acquired vs Revoked */}
                <div className="space-y-3 pt-4 border-t border-border/20">
                  <h4 className="text-xs font-black text-primary uppercase tracking-wider">
                    {currentLocale === 'ka' ? 'მოქალაქეობის წლიური დინამიკა (2015–2025)' : 'Yearly Trend of Citizenship (2015–2025)'}
                  </h4>
                  <Card className="border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm p-4 w-full">
                    <CardHeader className="p-0 pb-4">
                      <CardTitle className="text-sm font-bold text-foreground">
                        {currentLocale === 'ka' ? 'მოქალაქეობის მიღება და დაკარგვა წლების მიხედვით' : 'Citizenship Grants and Losses Over Time'}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {currentLocale === 'ka' ? 'წლიური სტატისტიკური ტენდენცია: 2015 - 2025' : 'Annual Statistical Trend: 2015 - 2025'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 h-[220px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={citizenshipYearlyData}
                          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="colorAcquired" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                            </linearGradient>
                            <linearGradient id="colorRevoked" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.2} />
                          <XAxis dataKey="year" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                          <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                          <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '11px', color: 'var(--foreground)' }} />
                          <Legend wrapperStyle={{ fontSize: '10px' }} />
                          <Area type="monotone" dataKey="acquired" name={currentLocale === 'ka' ? 'მიღებული მოქალაქეობა' : 'Acquired Citizenship'} stroke="#3b82f6" fillOpacity={1} fill="url(#colorAcquired)" strokeWidth={2} />
                          <Area type="monotone" dataKey="revoked" name={currentLocale === 'ka' ? 'შეწყვეტილი მოქალაქეობა' : 'Revoked Citizenship'} stroke="#f43f5e" fillOpacity={1} fill="url(#colorRevoked)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeMigrationSubTab === 'crisis' && (
              <div className="space-y-4 animate-fade-in">
                <h4 className="text-xs font-black text-primary uppercase tracking-wider">
                  {currentLocale === 'ka' ? 'დაცლილი სოფლები და სივრცითი კრიზისი' : 'Abandoned Villages & Spatial Crisis'}
                </h4>
                
                {/* Empty Villages Summary Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm p-4 flex items-center space-x-4">
                    <span className="text-3xl select-none">🏚️</span>
                    <div>
                      <h5 className="text-[11px] text-muted-foreground font-black uppercase tracking-wider">
                        {currentLocale === 'ka' ? 'სრულად დაცლილი სოფლები' : 'Entirely Depopulated Villages'}
                      </h5>
                      <p className="text-lg font-extrabold text-foreground mt-0.5">
                        223
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug">
                        {currentLocale === 'ka' ? 'დაცარიელდა 2002-2014 წლების აღწერებს შორის (61 სრულიად გაქრა)' : 'Abandoned between 2002–2014 censuses (61 disappeared entirely)'}
                      </p>
                    </div>
                  </Card>

                  <Card className="border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm p-4 flex items-center space-x-4">
                    <span className="text-3xl select-none">📉</span>
                    <div>
                      <h5 className="text-[11px] text-muted-foreground font-black uppercase tracking-wider">
                        {currentLocale === 'ka' ? 'დემოგრაფიული კოეფიციენტი (რაჭა-ლეჩხუმი)' : 'Demographic Average Age (Racha)'}
                      </h5>
                      <p className="text-lg font-extrabold text-foreground mt-0.5">
                        48.2 {currentLocale === 'ka' ? 'წელი' : 'Years'}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug">
                        {currentLocale === 'ka' ? 'ეროვნულ საშუალოზე (38.1 წელი) გაცილებით მაღალი, რეპროდუქციული ბაზა გაქრა' : 'Significantly higher than national average (38.1), reproductive base collapsed'}
                      </p>
                    </div>
                  </Card>
                </div>

                {/* Grid of Regional Profiles */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-2">
                  {abandonedVillagesData.map((village) => (
                    <Card key={village.id} className="border border-border/20 rounded-2xl bg-card/10 backdrop-blur-sm p-4 flex flex-col justify-between hover:border-primary/40 duration-200">
                      <div>
                        <div className="flex items-center space-x-2.5">
                          <span className="text-xl select-none">{village.emoji}</span>
                          <h5 className="text-xs font-black text-foreground">
                            {currentLocale === 'ka' ? village.name_ka : village.name_en}
                          </h5>
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                          {currentLocale === 'ka' ? village.details_ka : village.details_en}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto w-full border border-border/30 rounded-2xl bg-card/30 backdrop-blur-sm">
            <table className="min-w-full divide-y divide-border/20 text-xs">
              <thead className="bg-secondary/40">
                <tr>
                  <th className="px-4 py-3 text-left font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? 'მაჩვენებელი / დასახელება' : 'Indicator / Item'}
                  </th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? '2012 მნიშვნელობა' : '2012 Value'}
                  </th>
                  <th className="px-3 py-3 text-center font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? '2026 მნიშვნელობა' : '2026 Value'}
                  </th>
                  <th className="px-4 py-3 text-center font-black tracking-wider text-muted-foreground">
                    {currentLocale === 'ka' ? 'ცვლილება' : 'Calculated Change'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10 font-medium">
                {getFilteredData().map((item) => (
                  <tr key={item.id} className="hover:bg-secondary/20 duration-150">
                    <td className="px-4 py-3 text-left flex items-center space-x-3.5">
                      <span className="text-base select-none">{item.emoji}</span>
                      <span className="font-bold text-foreground">{item.name}</span>
                    </td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{item.val12}</td>
                    <td className="px-3 py-3 text-center text-foreground font-semibold">{item.val26}</td>
                    <td
                      className={`px-4 py-3 text-center font-extrabold ${getTrendColor(
                        item.trend
                      )}`}
                    >
                      {item.change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
