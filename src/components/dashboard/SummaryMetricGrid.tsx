'use client';

import React from 'react';
import { MacroMetric } from '@/types/dashboard';
import { Card, CardContent } from '../ui/Card';
import {
  TrendingUp,
  TrendingDown,
  Users,
  Wallet,
  ShoppingCart,
  Fuel,
} from 'lucide-react';

interface SummaryMetricGridProps {
  metrics: MacroMetric[];
}

export function SummaryMetricGrid({ metrics }: SummaryMetricGridProps) {
  // Resolve icon, colors, and backgrounds based on metric ID to match mockup 1-to-1
  const getMetricStyle = (id: string) => {
    switch (id) {
      case 'cpi_inflation':
        return {
          icon: <TrendingUp className="w-5 h-5 text-indigo-500" />,
          bgClass: 'bg-indigo-50/70 dark:bg-indigo-950/30',
          textColor: 'text-indigo-500'
        };
      case 'bread_price':
        return {
          icon: <span className="text-lg select-none">🍞</span>,
          bgClass: 'bg-orange-50/70 dark:bg-orange-950/30',
          textColor: 'text-orange-600'
        };
      case 'fuel_price':
        return {
          icon: <Fuel className="w-5 h-5 text-emerald-500" />,
          bgClass: 'bg-emerald-50/70 dark:bg-emerald-950/30',
          textColor: 'text-emerald-500'
        };
      case 'avg_wage':
        return {
          icon: <Wallet className="w-5 h-5 text-blue-500" />,
          bgClass: 'bg-blue-50/70 dark:bg-blue-950/30',
          textColor: 'text-blue-500'
        };
      case 'population':
        return {
          icon: <Users className="w-5 h-5 text-indigo-400" />,
          bgClass: 'bg-indigo-50/50 dark:bg-indigo-950/20',
          textColor: 'text-indigo-400'
        };
      case 'purchasing_power':
        return {
          icon: <ShoppingCart className="w-5 h-5 text-amber-500" />,
          bgClass: 'bg-amber-50/70 dark:bg-amber-950/30',
          textColor: 'text-amber-600'
        };
      default:
        return {
          icon: <TrendingUp className="w-5 h-5 text-indigo-500" />,
          bgClass: 'bg-indigo-50/70 dark:bg-indigo-950/30',
          textColor: 'text-indigo-500'
        };
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 w-full">
      {metrics.map((metric) => {
        const style = getMetricStyle(metric.id);
        const isNegative = metric.delta < 0;

        return (
          <Card
            key={metric.id}
            className="hover:scale-[1.03] hover:shadow-md duration-300 border border-border/30 p-4 flex flex-col justify-between bg-card/60 backdrop-blur-sm rounded-2xl"
          >
            <div className="space-y-4">
              {/* Card Header */}
              <div className="flex justify-between items-start">
                <span className={`p-2.5 rounded-2xl ${style.bgClass} flex items-center justify-center`}>
                  {style.icon}
                </span>
                <span className="text-[10px] font-extrabold text-muted-foreground/60 uppercase tracking-wider mt-1">
                  {metric.dateRange}
                </span>
              </div>

              {/* Title & Value */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-muted-foreground/80 leading-snug">
                  {metric.title_ka}
                </h4>
                <div className={`text-2xl font-black tracking-tight ${isNegative && metric.id !== 'population' ? 'text-semantic-red' : 'text-foreground'}`}>
                  {metric.value}
                </div>
              </div>
            </div>

            {/* Sub-label showing duration or description */}
            <div className="mt-3 pt-3 border-t border-border/15 text-[10px] text-muted-foreground/50 font-bold tracking-wider">
              {metric.id === 'purchasing_power' ? '2012 VS 2026' : '2012-2026'}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
