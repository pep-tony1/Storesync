'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import type { InventoryAlert } from '@/lib/mockData';

interface Props {
  alerts: InventoryAlert[];
}

export default function LowStockPanel({ alerts }: Props) {
  return (
    <div className="space-y-2">
      {alerts.map((alert) => {
        const pct = Math.round((alert.quantity / alert.min_stock_level) * 100);
        const isCritical = alert.quantity <= 5;
        return (
          <div
            key={`alert-${alert.id}`}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
              isCritical
                ? 'border-red-200 bg-red-50' :'border-amber-200 bg-amber-50'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                isCritical ? 'bg-red-100' : 'bg-amber-100'
              }`}
            >
              <Icon
                name="ExclamationTriangleIcon"
                size={15}
                className={isCritical ? 'text-red-600' : 'text-amber-600'}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <p className="text-xs font-semibold text-foreground truncate">
                  {alert.product_name}
                </p>
                <span
                  className={`text-xs font-bold tabular-nums shrink-0 ${
                    isCritical ? 'text-red-600' : 'text-amber-600'
                  }`}
                >
                  {alert.quantity} left
                </span>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground truncate">{alert.store_name}</p>
                <span className="text-muted-foreground/40 text-xs">·</span>
                <p className="text-xs text-muted-foreground">Min: {alert.min_stock_level}</p>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isCritical ? 'bg-red-500' : 'bg-amber-400'
                  }`}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}