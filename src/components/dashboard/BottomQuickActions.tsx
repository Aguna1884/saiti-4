'use client';

import React from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { BarChart2, Scale, Globe, Calendar, Moon } from 'lucide-react';
import { Card } from '../ui/Card';

interface BottomQuickActionsProps {
  currentLocale: 'ka' | 'en';
}

export function BottomQuickActions({ currentLocale }: BottomQuickActionsProps) {
  const { theme, setTheme } = useTheme();

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 w-full mt-10">
      
      {/* 1. Charts */}
      <Card
        onClick={() => handleScroll('comparison')}
        className="hover:scale-[1.02] hover:shadow-md duration-200 border border-slate-200/50 dark:border-slate-800/50 p-4 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl flex items-center space-x-3.5 cursor-pointer select-none"
      >
        <span className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 shrink-0">
          <BarChart2 className="w-5 h-5" />
        </span>
        <div>
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {currentLocale === 'ka' ? 'გრაფიკები' : 'Charts'}
          </h4>
          <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5 leading-snug">
            {currentLocale === 'ka' ? 'დააკვირდი ტენდენციებს' : 'Observe price trends'}
          </p>
        </div>
      </Card>

      {/* 2. Comparison */}
      <Card
        onClick={() => handleScroll('comparison')}
        className="hover:scale-[1.02] hover:shadow-md duration-200 border border-slate-200/50 dark:border-slate-800/50 p-4 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl flex items-center space-x-3.5 cursor-pointer select-none"
      >
        <span className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 shrink-0">
          <Scale className="w-5 h-5" />
        </span>
        <div>
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {currentLocale === 'ka' ? 'შედარება' : 'Comparison'}
          </h4>
          <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5 leading-snug">
            {currentLocale === 'ka' ? 'შედარე პროდუქტები' : 'Compare items'}
          </p>
        </div>
      </Card>

      {/* 3. Regions */}
      <Card
        onClick={() => handleScroll('regions')}
        className="hover:scale-[1.02] hover:shadow-md duration-200 border border-slate-200/50 dark:border-slate-800/50 p-4 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl flex items-center space-x-3.5 cursor-pointer select-none"
      >
        <span className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 shrink-0">
          <Globe className="w-5 h-5" />
        </span>
        <div>
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {currentLocale === 'ka' ? 'რეგიონები' : 'Regions'}
          </h4>
          <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5 leading-snug">
            {currentLocale === 'ka' ? 'მონაცემები რეგიონების მიხედვით' : 'Data by regions'}
          </p>
        </div>
      </Card>

      {/* 4. Timeline */}
      <Card
        onClick={() => handleScroll('comparison')}
        className="hover:scale-[1.02] hover:shadow-md duration-200 border border-slate-200/50 dark:border-slate-800/50 p-4 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl flex items-center space-x-3.5 cursor-pointer select-none"
      >
        <span className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 shrink-0">
          <Calendar className="w-5 h-5" />
        </span>
        <div>
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {currentLocale === 'ka' ? 'დროის ხაზი' : 'Timeline'}
          </h4>
          <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5 leading-snug">
            {currentLocale === 'ka' ? 'მონაცემები წლების მიხედვით' : 'Data by years'}
          </p>
        </div>
      </Card>

      {/* 5. Dark Mode Toggle */}
      <Card
        onClick={toggleTheme}
        className="hover:scale-[1.02] hover:shadow-md duration-200 border border-indigo-200/40 dark:border-indigo-950/40 p-4 bg-indigo-50/20 dark:bg-indigo-950/5 rounded-2xl flex items-center justify-between cursor-pointer select-none col-span-1"
      >
        <div className="flex items-center space-x-3.5">
          <span className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
            <Moon className="w-5 h-5" />
          </span>
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {currentLocale === 'ka' ? 'ბნელი რეჟიმი' : 'Dark Mode'}
            </h4>
            <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5 leading-snug max-w-[120px]">
              {currentLocale === 'ka' ? 'ჩართე კომფორტისთვის' : 'Toggle dark theme'}
            </p>
          </div>
        </div>

        {/* Toggle Switch UI */}
        <div className="relative flex items-center shrink-0">
          <div className={`w-9 h-5 rounded-full transition-colors duration-200 ${
            theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-800'
          }`} />
          <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200 shadow-sm ${
            theme === 'dark' ? 'translate-x-4' : 'translate-x-0'
          }`} />
        </div>
      </Card>

    </div>
  );
}
