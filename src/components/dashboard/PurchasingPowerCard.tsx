'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PurchasingPowerData } from '@/types/dashboard';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Check } from 'lucide-react';

interface PurchasingPowerCardProps {
  data: PurchasingPowerData[];
}

export function PurchasingPowerCard({ data }: PurchasingPowerCardProps) {
  const params = useParams();
  const router = useRouter();
  const currentLocale = params?.locale === 'en' ? 'en' : 'ka';

  // Find 2012 and 2026 records
  const data2012 = data.find((d) => d.year === '2012');
  const data2026 = data.find((d) => d.year === '2026');

  return (
    <Card className="border border-slate-200/50 dark:border-slate-800/50 w-full bg-white dark:bg-slate-900 rounded-[28px] p-5 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all duration-300">
      
      {/* Card Header */}
      <CardHeader className="p-0 pb-5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            {currentLocale === 'ka' ? 'მსყიდველუნარიანობა' : 'Purchasing Power'}
          </CardTitle>
          
          {/* Detailed Link */}
          <button
            onClick={() => router.push(`/${currentLocale}/goods`)}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center space-x-1 cursor-pointer select-none group"
          >
            <span>{currentLocale === 'ka' ? 'დეტალურად' : 'Details'}</span>
            <span className="group-hover:translate-x-1 duration-150 transition-transform">→</span>
          </button>
        </div>
      </CardHeader>
      
      {/* Double Column Comparison Layout with Central Badge Overlap */}
      <CardContent className="p-0 relative">
        <div className="grid grid-cols-2 gap-4 w-full relative">
          
          {/* Column 1: Year 2012 */}
          <div className="rounded-2xl p-4 bg-slate-50/50 dark:bg-slate-950/20 border border-slate-200/30 dark:border-slate-800/30 space-y-3">
            <div className="space-y-0.5">
              <h3 className="text-[11px] sm:text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                {currentLocale === 'ka' ? '2012 წელი' : 'Year 2012'}
              </h3>
              <div className="text-base sm:text-lg font-black text-slate-800 dark:text-slate-100">
                100 ₾-ად
              </div>
              <p className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {currentLocale === 'ka' ? 'შეგეძლოთ:' : 'You could buy:'}
              </p>
            </div>
            
            <ul className="space-y-2">
              {data2012?.itemsYield.map((item, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-100/70 dark:bg-emerald-950/20 text-emerald-500 shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>
                    <span className="text-emerald-500 font-extrabold pr-0.5">{item.quantity}</span>{' '}
                    {currentLocale === 'ka' ? item.itemName : item.itemNameEn}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Year 2026 */}
          <div className="rounded-2xl p-4 bg-red-50/10 dark:bg-red-950/5 border border-red-200/10 dark:border-red-900/10 space-y-3">
            <div className="space-y-0.5">
              <h3 className="text-[11px] sm:text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                {currentLocale === 'ka' ? '2026 წელი' : 'Year 2026'}
              </h3>
              <div className="text-base sm:text-lg font-black text-slate-800 dark:text-slate-100">
                100 ₾-ად
              </div>
              <p className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {currentLocale === 'ka' ? 'შეგიძლიათ:' : 'You can buy:'}
              </p>
            </div>
            
            <ul className="space-y-2">
              {data2026?.itemsYield.map((item, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span className="flex items-center justify-center w-4 h-4 rounded-full bg-red-100/70 dark:bg-red-950/20 text-red-500 shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>
                    <span className="text-red-500 font-extrabold pr-0.5">{item.quantity}</span>{' '}
                    {currentLocale === 'ka' ? item.itemName : item.itemNameEn}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Central Overlapping Circle Badge (Positioned absolute in center) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[84px] h-[84px] rounded-full bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 flex flex-col items-center justify-center text-center shadow-md shadow-slate-200/20 dark:shadow-none select-none z-10">
            <span className="text-sm font-black text-red-500 leading-none">-35%</span>
            <span className="text-[7px] font-black text-slate-400 dark:text-slate-500 tracking-tighter uppercase leading-none mt-1">
              {currentLocale === 'ka' ? 'მსყიდველობითი' : 'Purchasing'}
            </span>
            <span className="text-[7px] font-black text-slate-400 dark:text-slate-500 tracking-tighter uppercase leading-none">
              {currentLocale === 'ka' ? 'უნარიანობა' : 'Power'}
            </span>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
