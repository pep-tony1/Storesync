'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { Store } from '@/lib/mockData';

interface Props {
  stores: Store[];
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  const val = payload[0].value as number;
  return (
    <div className="bg-card border border-border rounded-lg shadow-lg px-3 py-2">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-sm font-semibold text-foreground tabular-nums">
        ₦{val.toLocaleString('en-NG')}
      </p>
    </div>
  );
}

const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#f59e0b', '#10b981'];

export default function StorePerformanceChart({ stores }: Props) {
  const data = stores.map((s) => ({
    name: s.name.split(' ')[0],
    revenue: s.revenue_month,
    status: s.status,
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barSize={32}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: number) => `₦${(v / 1_000_000).toFixed(1)}M`}
          width={60}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.5 }} />
        <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
          {data.map((entry, idx) => (
            <Cell
              key={`store-bar-${idx}`}
              fill={entry.status === 'under_maintenance' ? '#d1d5db' : COLORS[idx % COLORS.length]}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}