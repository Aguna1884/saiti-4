'use client';

import React from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { PricePoint, InflationPoint, GoodsKey, InflationKey } from '@/types/data';
import { Dictionary } from '@/types/i18n';
import { formatGEL, formatPercent } from '@/lib/utils/tailwind';
import { calculateCorrelation, getCombinedData } from '@/lib/actions/stats';

interface ComparisonChartProps {
  goodsData: PricePoint[];
  inflationData: InflationPoint[];
  selectedGood: GoodsKey;
  selectedMetric: InflationKey;
  dict: Dictionary;
}

export function ComparisonChart({
  goodsData,
  inflationData,
  selectedGood,
  selectedMetric,
  dict,
}: ComparisonChartProps) {
  const combined = getCombinedData(goodsData, inflationData);
  const rValue = calculateCorrelation(goodsData, inflationData, selectedGood, selectedMetric);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const goodPayload = payload.find((p: any) => p.dataKey === selectedGood);
      const metricPayload = payload.find((p: any) => p.dataKey === selectedMetric);

      return (
        <div className="glass-panel rounded-xl p-4 shadow-xl border border-border/80 text-xs">
          <p className="font-bold text-foreground mb-2">
            {dict.charts.year}: {label}
          </p>
          <div className="space-y-1.5">
            {goodPayload && (
              <div className="flex items-center space-x-4 justify-between">
                <span className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full block bg-amber-500" />
                  <span className="text-muted-foreground">{dict.goods[selectedGood]}</span>
                </span>
                <span className="font-bold text-foreground">
                  {formatGEL(goodPayload.value)}
                </span>
              </div>
            )}
            {metricPayload && (
              <div className="flex items-center space-x-4 justify-between">
                <span className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full block bg-indigo-500" />
                  <span className="text-muted-foreground">{dict.inflation[selectedMetric]}</span>
                </span>
                <span className="font-bold text-foreground">
                  {formatPercent(metricPayload.value)}
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  // Get correlation strength label
  const getCorrelationStrength = (r: number) => {
    const abs = Math.abs(r);
    if (abs > 0.7) return { label: 'ძლიერი (Strong)', color: 'text-emerald-500' };
    if (abs > 0.4) return { label: 'საშუალო (Moderate)', color: 'text-amber-500' };
    if (abs > 0.1) return { label: 'სუსტი (Weak)', color: 'text-zinc-400' };
    return { label: 'უმნიშვნელო (Negligible)', color: 'text-muted-foreground' };
  };

  const strength = getCorrelationStrength(rValue);

  return (
    <div className="space-y-4">
      {/* Correlation Summary Badge */}
      <div className="flex justify-between items-center bg-secondary/35 border border-border/50 rounded-xl px-4 py-3 text-xs">
        <span className="text-muted-foreground font-medium">{dict.dashboard.correlationAnalysis}</span>
        <div className="flex space-x-3 items-center">
          <span className="font-semibold text-foreground">
            Pearson r = <span className={strength.color}>{rValue.toFixed(3)}</span>
          </span>
          <span className="text-border">|</span>
          <span className={`font-bold ${strength.color}`}>{strength.label}</span>
        </div>
      </div>

      <div className="w-full h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={combined} margin={{ top: 10, right: -10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.3} />
            <XAxis
              dataKey="year"
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            {/* Left YAxis - Commodity Price */}
            <YAxis
              yAxisId="left"
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₾${v}`}
              dx={-5}
            />
            {/* Right YAxis - Inflation Metric */}
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
              dx={5}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '12px', paddingBottom: '10px' }}
            />

            {/* Price plotted as a soft Line */}
            <Line
              yAxisId="left"
              type="monotone"
              dataKey={selectedGood}
              name={dict.goods[selectedGood]}
              stroke="#f59e0b" // Amber
              strokeWidth={3}
              dot={{ r: 3 }}
              activeDot={{ r: 6 }}
              animationDuration={600}
            />

            {/* Macro indicator plotted as a translucent Area or Line */}
            <Bar
              yAxisId="right"
              dataKey={selectedMetric}
              name={dict.inflation[selectedMetric]}
              fill="#6366f1" // Indigo
              opacity={0.35}
              radius={[3, 3, 0, 0]}
              maxBarSize={25}
              animationDuration={600}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
