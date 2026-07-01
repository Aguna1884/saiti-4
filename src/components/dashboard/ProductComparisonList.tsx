'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProductPriceData } from '@/types/dashboard';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { formatGEL } from '@/lib/utils/tailwind';

interface ProductComparisonListProps {
  products: ProductPriceData[];
}

export function ProductComparisonList({ products }: ProductComparisonListProps) {
  const params = useParams();
  const router = useRouter();
  const currentLocale = params?.locale === 'en' ? 'en' : 'ka';

  // Get matching product emojis
  const getProductEmoji = (id: string) => {
    switch (id) {
      case 'bread':
        return '🍞';
      case 'eggs':
        return '🥚';
      case 'fuel':
        return '⛽';
      default:
        return '📦';
    }
  };

  return (
    <Card className="border border-slate-200/50 dark:border-slate-800/50 w-full bg-white dark:bg-slate-900 rounded-[28px] p-5 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all duration-300">
      
      {/* Card Header */}
      <CardHeader className="p-0 pb-5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            {currentLocale === 'ka' ? 'ყველაზე მოძებნადი პროდუქტები' : 'Most Popular Products'}
          </CardTitle>
          
          {/* "All" Link */}
          <button
            onClick={() => router.push(`/${currentLocale}/goods`)}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center space-x-1 cursor-pointer select-none group"
          >
            <span>{currentLocale === 'ka' ? 'ყველა' : 'All'}</span>
            <span className="group-hover:translate-x-1 duration-150 transition-transform">→</span>
          </button>
        </div>
      </CardHeader>
      
      {/* Products Grid (3 columns side-by-side) */}
      <CardContent className="p-0">
        <div className="grid grid-cols-3 gap-3 w-full">
          {products.map((product) => {
            const emoji = getProductEmoji(product.id);
            return (
              <div
                key={product.id}
                className="flex flex-col items-center justify-between p-3 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 border border-slate-200/30 dark:border-slate-800/30 hover:border-slate-200 dark:hover:border-slate-800 transition-all duration-300 hover:scale-[1.02] text-center"
              >
                {/* 1. Emoji Graphic */}
                <div className="text-3xl select-none py-1.5">{emoji}</div>

                {/* 2. Name & Unit */}
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {currentLocale === 'ka' ? product.name_ka : product.name_en}
                  </h4>
                  <p className="text-[9px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                    {currentLocale === 'ka' ? product.unit_ka : product.unit_en}
                  </p>
                </div>

                {/* 3. Year / Price grid */}
                <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 w-full pt-3 mt-3 border-t border-slate-200/40 dark:border-slate-800/40 text-[9px] sm:text-[10px] font-bold text-slate-400 dark:text-slate-500">
                  <div>
                    <span className="block text-[8px] font-black uppercase text-slate-400/70 tracking-wider">2012</span>
                    <span className="text-slate-700 dark:text-slate-300">{formatGEL(product.price_2012)}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] font-black uppercase text-slate-400/70 tracking-wider">2026</span>
                    <span className="text-slate-800 dark:text-slate-100 font-extrabold">{formatGEL(product.price_2026)}</span>
                  </div>
                </div>

                {/* 4. Price Increase Badge */}
                <div className="mt-3 w-full flex justify-center">
                  <span className="inline-flex items-center space-x-0.5 px-2 py-0.5 rounded-lg bg-red-50 dark:bg-red-950/20 text-red-500 text-[10px] font-black tracking-wide border border-red-100/50 dark:border-red-950/30">
                    <span>↑</span>
                    <span>{product.percentageChange.toFixed(0)}%</span>
                  </span>
                </div>

              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
