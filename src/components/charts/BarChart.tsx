'use client';

import React from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import { InflationPoint, InflationKey } from '@/types/data';
import { Dictionary } from '@/types/i18n';
import { formatPercent } from '@/lib/utils/tailwind';

interface BarChartProps {
  data: InflationPoint[];
  selectedMetrics: InflationKey[];
  dict: Dictionary;
}

const METRIC_COLORS: Record<InflationKey, string> = {
  headlineInflation: '#6366f1', // Indigo
  foodInflation: '#f43f5e',     // Rose/Ruby
  energyInflation: '#eab308',   // Yellow/Amber
  gdpGrowthRate: '#10b981',     // Emerald Green
};

export function BarChart({ data, selectedMetrics, dict }: BarChartProps) {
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
                <span
                  className={`font-bold ${
                    entry.value >= 0 ? 'text-emerald-500' : 'text-rose-500'
                  }`}
                >
                  {formatPercent(entry.value)}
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
        <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
            tickFormatter={(v) => `${v}%`}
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
          
          {/* Zero baseline for inflation fluctuations */}
          <ReferenceLine y={0} stroke="var(--border)" strokeWidth={1.5} />

          {selectedMetrics.map((key) => {
            if (key === 'gdpGrowthRate') {
              // Plot GDP as a distinctive Line
              return (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={dict.inflation[key]}
                  stroke={METRIC_COLORS[key]}
                  strokeWidth={3.5}
                  dot={{ r: 4, strokeWidth: 1.5 }}
                  activeDot={{ r: 7, strokeWidth: 0 }}
                  animationDuration={600}
                />
              );
            }
            // Plot inflation indices as Bars
            return (
              <Bar
                key={key}
                dataKey={key}
                name={dict.inflation[key]}
                fill={METRIC_COLORS[key]}
                radius={[4, 4, 0, 0]}
                maxBarSize={30}
                animationDuration={600}
              />
            );
          })}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
