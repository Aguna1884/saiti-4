'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceDot,
} from 'recharts';
import { InflationPoint } from '@/types/data';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';

interface InflationDynamicsCardProps {
  data: InflationPoint[];
}

export function InflationDynamicsCard({ data }: InflationDynamicsCardProps) {
  const params = useParams();
  const router = useRouter();
  const currentLocale = params?.locale === 'en' ? 'en' : 'ka';

  return (
    <Card className="border border-slate-200/50 dark:border-slate-800/50 w-full bg-white dark:bg-slate-900 rounded-[28px] p-5 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all duration-300">
      
      {/* Card Header */}
      <CardHeader className="p-0 pb-5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            {currentLocale === 'ka' ? 'ინფლაციის დინამიკა' : 'Inflation Dynamics'}
          </CardTitle>
          
          {/* Year Range Dropdown Selector */}
          <div className="relative">
            <select 
              defaultValue="2012-2026"
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1 text-[10px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 outline-none cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <option value="2012-2026">2012 - 2026</option>
              <option value="2012-2018">2012 - 2018</option>
              <option value="2018-2026">2018 - 2026</option>
            </select>
          </div>
        </div>
      </CardHeader>
      
      {/* Chart Content */}
      <CardContent className="p-0 space-y-4">
        <div className="w-full h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 25, right: 10, left: -25, bottom: 0 }}
            >
              <defs>
                <linearGradient id="inflationGradientMock" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.15} />
              <XAxis
                dataKey="year"
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                dy={8}
                padding={{ left: 10, right: 10 }}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v}%`}
                dx={-8}
                ticks={[0, 5, 10, 15, 20]}
              />
              <Tooltip 
                contentStyle={{ 
                  background: 'var(--card)', 
                  border: '1px solid var(--border)', 
                  borderRadius: '12px', 
                  fontSize: '11px', 
                  color: 'var(--foreground)' 
                }} 
              />
              
              <Area
                type="monotone"
                dataKey="headlineInflation"
                stroke="#4f46e5"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#inflationGradientMock)"
                dot={{ stroke: '#4f46e5', strokeWidth: 1.5, fill: '#ffffff', r: 3 }}
                activeDot={{ r: 5 }}
                animationDuration={600}
              />

              {/* Render a persistent tooltip box over the 2022 peak dot (11.9%) */}
              <ReferenceDot
                x="2022"
                y={11.9}
                r={4}
                fill="#4f46e5"
                stroke="#ffffff"
                strokeWidth={1.5}
                label={{
                  value: currentLocale === 'ka' ? '2022 \n ინფლაცია: 11.9%' : '2022 \n Inflation: 11.9%',
                  position: 'top',
                  fill: '#1e293b',
                  fontSize: 10,
                  fontWeight: 800,
                  offset: 8,
                  className: 'bg-white shadow-md border border-slate-200 p-2 rounded-lg'
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Footer Link */}
        <div className="pt-3 border-t border-slate-200/50 dark:border-slate-800/50 flex justify-start">
          <button
            onClick={() => router.push(`/${currentLocale}/inflation`)}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center space-x-1 cursor-pointer select-none group"
          >
            <span>{currentLocale === 'ka' ? 'დეტალურად ნახვა' : 'View details'}</span>
            <span className="group-hover:translate-x-1 duration-150 transition-transform">→</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
