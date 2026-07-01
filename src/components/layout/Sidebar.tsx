'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/tailwind';
import { Dictionary, Locale } from '@/types/i18n';
import { LayoutDashboard, ShoppingBag, Percent } from 'lucide-react';

interface SidebarProps {
  dict: Dictionary;
  currentLocale: Locale;
}

export function Sidebar({ dict, currentLocale }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    {
      label: dict.nav.dashboard,
      href: `/${currentLocale}`,
      icon: LayoutDashboard,
      active: pathname === `/${currentLocale}` || pathname === `/${currentLocale}/`,
    },
    {
      label: dict.nav.goods,
      href: `/${currentLocale}/goods`,
      icon: ShoppingBag,
      active: pathname.startsWith(`/${currentLocale}/goods`),
    },
    {
      label: dict.nav.inflation,
      href: `/${currentLocale}/inflation`,
      icon: Percent,
      active: pathname.startsWith(`/${currentLocale}/inflation`),
    },
  ];

  return (
    <aside className="w-full md:w-64 glass-panel border-r border-border md:min-h-[calc(100vh-73px)] p-6 transition-all duration-300">
      <nav className="space-y-2 flex md:flex-col flex-row flex-wrap justify-around md:justify-start gap-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all w-full select-none cursor-pointer",
                item.active
                  ? "bg-primary text-white shadow-md shadow-primary/10"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline md:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
