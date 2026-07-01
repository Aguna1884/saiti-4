'use client';

import React from 'react';
import {
  ResponsiveContainer,
  LineChart as ReChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { PricePoint, GoodsKey } from '@/types/data';
import { Dictionary } from '@/types/i18n';
import { formatGEL } from '@/lib/utils/tailwind';

interface LineChartProps {
  data: PricePoint[];
  selectedGoods: GoodsKey[];
  dict: Dictionary;
}

const GOODS_COLORS: Record<GoodsKey, string> = {
  eggs: '#f59e0b', // Amber
  bread: '#8b5cf6', // Violet
  fuel: '#ef4444', // Red
  milk: '#06b6d4', // Cyan
  meat: '#10b981', // Emerald
};

export function LineChart({ data, selectedGoods, dict }: LineChartProps) {
  // Custom glassmorphic tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel rounded-xl p-4 shadow-xl border border-border/80 text-xs">
          <p className="font-bold text-foreground mb-2">
            {dict.charts.year}: {label}
          </p>
          <div className="space-y-1.5">
            {payload.map((entry: any) => (
              <div key={entry.name} className="flex items-center space-x-4 justify-between">
                <span className="flex items-center space-x-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full block"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-muted-foreground">{entry.name}</span>
                </span>
                <span className="font-bold text-foreground">
                  {formatGEL(entry.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <ReChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.3} />
          <XAxis
            dataKey="year"
            stroke="var(--muted-foreground)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          <YAxis
            stroke="var(--muted-foreground)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `₾${v}`}
            dx={-10}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="top"
            height={36}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', paddingBottom: '10px' }}
          />
          {selectedGoods.map((key) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              name={dict.goods[key]}
              stroke={GOODS_COLORS[key]}
              strokeWidth={3}
              activeDot={{ r: 6, strokeWidth: 0 }}
              dot={{ r: 3, strokeWidth: 1 }}
              animationDuration={600}
            />
          ))}
        </ReChart>
      </ResponsiveContainer>
    </div>
  );
}
