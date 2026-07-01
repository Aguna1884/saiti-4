'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ReferenceDot,
} from 'recharts';
import { TimeSeriesData } from '@/types/dashboard';
import { Search } from 'lucide-react';

interface HeroTrendChartProps {
  data: TimeSeriesData;
}

export function HeroTrendChart({ data }: HeroTrendChartProps) {
  const params = useParams();
  const router = useRouter();
  const currentLocale = params?.locale === 'en' ? 'en' : 'ka';
  const [searchQuery, setSearchQuery] = useState('');

  // Frequently searched tags
  const tags = [
    { label_ka: '🍞 პური', label_en: '🍞 Bread', id: 'bread' },
    { label_ka: '🥚 კვერცხი', label_en: '🥚 Eggs', id: 'eggs' },
    { label_ka: '⛽ საწვავი', label_en: '⛽ Fuel', id: 'fuel' },
    { label_ka: '🥛 რძე', label_en: '🥛 Milk', id: 'milk' },
    { label_ka: '🥩 ხორცი', label_en: '🥩 Meat', id: 'meat' }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/${currentLocale}/goods?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleTagClick = (tagId: string) => {
    router.push(`/${currentLocale}/goods?search=${encodeURIComponent(tagId)}`);
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-[32px] p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm relative overflow-hidden transition-all duration-300">
      
      {/* LEFT COLUMN: Texts, Search input and Tags (5 cols on lg) */}
      <div className="lg:col-span-5 space-y-6 z-10 flex flex-col justify-center">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-[38px] font-black text-slate-800 dark:text-slate-100 tracking-tight leading-[1.15]">
            {currentLocale === 'ka' ? (
              <>
                როგორ შეიცვალა<br />
                საქართველოში <span className="text-indigo-600 dark:text-indigo-400">ფასები</span><br />
                <span className="text-indigo-600 dark:text-indigo-400">2012-2026</span> წლებში?
              </>
            ) : (
              <>
                How did <span className="text-indigo-600 dark:text-indigo-400">prices</span> change<br />
                in Georgia in the years<br />
                <span className="text-indigo-600 dark:text-indigo-400">2012-2026</span>?
              </>
            )}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm font-medium">
            {currentLocale === 'ka'
              ? 'შედარე პროდუქტები, ინფლაცია, ხელფასები და მოსახლეობის მსყიდველუნარიანობა.'
              : 'Compare products, inflation dynamics, average wages, and real purchasing power.'}
          </p>
        </div>

        {/* Search Bar Container */}
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
          <div className="relative flex items-center bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-1 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-600 ml-3.5 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={currentLocale === 'ka' ? 'მოძებნე პროდუქტი...' : 'Search product...'}
              className="w-full bg-transparent border-none outline-none py-2.5 px-3 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 duration-150 p-2.5 rounded-xl text-white shadow-sm flex items-center justify-center cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 max-w-md">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1 select-none">
            {currentLocale === 'ka' ? 'ხშირად მოძებნადი:' : 'Popular:'}
          </span>
          {tags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => handleTagClick(tag.id)}
              className="px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:text-slate-300 bg-slate-100/70 dark:bg-slate-800/40 hover:bg-slate-200/80 dark:hover:bg-slate-800/80 rounded-lg cursor-pointer duration-150 transition-colors select-none"
            >
              {currentLocale === 'ka' ? tag.label_ka : tag.label_en}
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN: Tbilisi Background Image + Superimposed AreaChart (7 cols on lg) */}
      <div className="lg:col-span-7 w-full h-[260px] sm:h-[320px] rounded-[24px] relative overflow-hidden flex flex-col justify-end border border-slate-200/40 dark:border-slate-800/40">
        
        {/* Background Image of Tbilisi Sky Line */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-90 dark:opacity-30 mix-blend-multiply dark:mix-blend-normal" 
          style={{ backgroundImage: "url('/tbilisi_bg.png')" }}
        />
        
        {/* Overlay subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/40 to-transparent dark:from-slate-900/90 dark:via-slate-900/20 dark:to-transparent pointer-events-none" />

        {/* 2026 Pill Badge Overlay (Pill at top right of the chart) */}
        <div className="absolute top-4 right-4 z-10 flex flex-col items-center bg-indigo-600 text-white rounded-xl py-1.5 px-3.5 shadow-md shadow-indigo-600/20 border border-indigo-500/20">
          <span className="text-[10px] font-black tracking-widest uppercase">2026</span>
          <span className="text-sm font-black leading-tight">+177%</span>
        </div>

        {/* Recharts Area Chart */}
        <div className="w-full h-[180px] sm:h-[220px] z-10 relative pr-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
            >
              <defs>
                <linearGradient id="heroGradientMock" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="year" 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                dy={5}
                padding={{ left: 10, right: 10 }}
              />
              <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />
              
              <Area
                type="monotone"
                dataKey="value"
                stroke="#4f46e5"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#heroGradientMock)"
                animationDuration={800}
                dot={{ stroke: '#4f46e5', strokeWidth: 1.5, fill: '#ffffff', r: 3.5 }}
                activeDot={{ r: 5 }}
              />
              
              <ReferenceDot
                x="2026"
                y={177.0}
                r={5.5}
                fill="#4f46e5"
                stroke="#ffffff"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
    </div>
  );
}
