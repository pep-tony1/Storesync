'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { useCurrency } from '@/lib/useCurrency';
import type { Store, InventoryAlert } from '@/lib/mockData';

interface Props {
  stores: Store[];
  todayRevenue: number;
  todaySalesCount: number;
  lowStockAlerts: InventoryAlert[];
}

export default function DashboardKpiCards({
  stores,
  todayRevenue,
  todaySalesCount,
  lowStockAlerts,
}: Props) {
  const { format } = useCurrency();
  const activeStores = stores.filter((s) => s.status === 'active').length;
  const criticalCount = lowStockAlerts.filter((a) => a.quantity <= 5).length;

  const cards = [
    {
      id: 'kpi-revenue',
      label: "Today\'s Revenue",
      value: format(todayRevenue, { compact: false }),
      sub: `+12.4% vs yesterday`,
      trend: 'up' as const,
      icon: 'CurrencyDollarIcon',
      accent: 'bg-blue-50 text-blue-600',
      iconBg: 'bg-blue-100',
      colSpan: 'col-span-2',
    },
    {
      id: 'kpi-sales',
      label: "Sales Transactions",
      value: String(todaySalesCount),
      sub: '41 transactions today',
      trend: 'up' as const,
      icon: 'ShoppingCartIcon',
      accent: 'bg-indigo-50 text-indigo-600',
      iconBg: 'bg-indigo-100',
      colSpan: 'col-span-1',
    },
    {
      id: 'kpi-stores',
      label: 'Active Stores',
      value: `${activeStores}/${stores.length}`,
      sub: '1 under maintenance',
      trend: 'neutral' as const,
      icon: 'BuildingStorefrontIcon',
      accent: 'bg-green-50 text-green-600',
      iconBg: 'bg-green-100',
      colSpan: 'col-span-1',
    },
    {
      id: 'kpi-lowstock',
      label: 'Low Stock Alerts',
      value: String(lowStockAlerts.length),
      sub: `${criticalCount} critical — reorder now`,
      trend: 'down' as const,
      icon: 'ExclamationTriangleIcon',
      accent: 'bg-red-50 text-red-600',
      iconBg: 'bg-red-100',
      colSpan: 'col-span-1',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.id}
          className={`card p-5 hover:shadow-md transition-shadow duration-200 ${
            card.id === 'kpi-revenue' ? 'md:col-span-2' : ''
          } ${card.id === 'kpi-lowstock' ? 'border-red-200 bg-red-50/30' : ''}`}
        >
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-medium text-muted-foreground tracking-wide uppercase" style={{ letterSpacing: '0.06em' }}>
              {card.label}
            </p>
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${card.iconBg}`}>
              <Icon name={card.icon as Parameters<typeof Icon>[0]['name']} size={18} className={card.accent.split(' ')[1]} />
            </div>
          </div>

          <p className={`tabular-nums font-bold text-foreground mb-1 ${card.id === 'kpi-revenue' ? 'text-3xl' : 'text-2xl'}`}>
            {card.value}
          </p>

          <div className="flex items-center gap-1">
            {card.trend === 'up' && (
              <Icon name="ArrowTrendingUpIcon" size={13} className="text-green-500" />
            )}
            {card.trend === 'down' && (
              <Icon name="ArrowTrendingDownIcon" size={13} className="text-red-500" />
            )}
            <p className={`text-xs ${
              card.trend === 'up' ? 'text-green-600' :
              card.trend === 'down'? 'text-red-600' : 'text-muted-foreground'
            }`}>
              {card.sub}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}