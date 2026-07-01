'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Dictionary, Locale } from '@/types/i18n';
import { locales } from '@/lib/i18n/dictionary';

interface HeaderProps {
  dict: Dictionary;
  currentLocale: Locale;
}

export function Header({ dict, currentLocale }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLanguageChange = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;
    
    const segments = pathname.split('/');
    if (segments[1] === currentLocale) {
      segments[1] = newLocale;
    } else {
      segments.unshift('', newLocale);
    }
    
    const newPath = segments.filter((s, idx) => idx === 0 || s).join('/');
    router.push(newPath || `/${newLocale}`);
  };

  // Nav items from the mockup
  const navItems = [
    { label_ka: 'მთავარი', label_en: 'Main', href: `/${currentLocale}`, active: pathname === `/${currentLocale}` || pathname === `/${currentLocale}/` },
    { label_ka: 'პროდუქტები', label_en: 'Products', href: `/${currentLocale}/goods`, active: pathname.startsWith(`/${currentLocale}/goods`) },
    { label_ka: 'გრაფიკები', label_en: 'Charts', href: `/${currentLocale}/inflation`, active: pathname.startsWith(`/${currentLocale}/inflation`) },
    { label_ka: 'შედარება', label_en: 'Comparison', href: `#comparison`, active: false },
    { label_ka: 'მსყიდველუნარიანობა', label_en: 'Purchasing Power', href: `#purchasing-power`, active: false },
    { label_ka: 'რეგიონები', label_en: 'Regions', href: `#regions`, active: false },
    { label_ka: 'შესახებ', label_en: 'About', href: `#about`, active: false }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 py-3.5 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
      {/* Left side: Logo & Title */}
      <div className="flex items-center space-x-3">
        {/* Custom Blue-Purple Bar Chart Logo Icon */}
        <div className="flex items-end space-x-1 h-6 select-none">
          <div className="w-1.5 h-3 bg-indigo-500 rounded-sm"></div>
          <div className="w-1.5 h-4.5 bg-indigo-500 rounded-sm"></div>
          <div className="w-1.5 h-6 bg-indigo-500 rounded-sm"></div>
        </div>
        <div>
          <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-slate-800 dark:text-slate-100 leading-tight">
            {currentLocale === 'ka' ? 'საქართველოს ეკონომიკა' : "Georgia's Economy"}
          </h1>
          <p className="text-[10px] font-black text-muted-foreground/60 tracking-wider">
            {currentLocale === 'ka' ? 'მონაცემები 2012-2026' : 'Data 2012-2026'}
          </p>
        </div>
      </div>

      {/* Center: Navigation Menu */}
      <nav className="hidden lg:flex items-center space-x-6">
        {navItems.map((item) => (
          <button
            key={item.label_ka}
            onClick={() => {
              if (item.href.startsWith('#')) {
                const element = document.getElementById(item.href.substring(1));
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                } else {
                  router.push(`/${currentLocale}${item.href}`);
                }
              } else {
                router.push(item.href);
              }
            }}
            className={`text-xs font-bold tracking-tight py-2 px-1 relative cursor-pointer duration-200 transition-colors select-none ${
              item.active
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100'
            }`}
          >
            {currentLocale === 'ka' ? item.label_ka : item.label_en}
            {item.active && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-indigo-600 dark:bg-indigo-400 rounded-full" />
            )}
          </button>
        ))}
      </nav>
      
      {/* Right side: Actions */}
      <div className="flex items-center space-x-4">
        <ThemeToggle />
        
        {/* Language Switcher */}
        <div className="flex items-center">
          {locales.map((l) => (
            <button
              key={l}
              onClick={() => handleLanguageChange(l)}
              className={`w-7 h-7 flex items-center justify-center text-[10px] font-black rounded-lg border cursor-pointer duration-150 transition-all select-none ${
                currentLocale === l
                  ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 shadow-sm'
                  : 'border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600'
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Login Button */}
        <button className="hidden sm:block px-4 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 duration-150 rounded-xl cursor-pointer select-none shadow-sm shadow-indigo-600/10">
          {currentLocale === 'ka' ? 'შესვლა' : 'Sign In'}
        </button>
      </div>
    </header>
  );
}
