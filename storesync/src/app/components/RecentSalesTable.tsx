'use client';

import React from 'react';

import StatusBadge from '@/components/ui/StatusBadge';
import { useCurrency } from '@/lib/useCurrency';

import type { Sale } from '@/lib/mockData';

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cash: 'Cash',
  card: 'Card',
  bank_transfer: 'Bank Transfer',
  digital_wallet: 'e-Wallet',
  credit: 'Credit',
  split: 'Split',
};

function formatDate(iso: string) {
  const d = new Date(iso);
  const hh = d.getHours().toString().padStart(2, '0');
  const mm = d.getMinutes().toString().padStart(2, '0');
  const day = d.getDate().toString().padStart(2, '0');
  const mon = (d.getMonth() + 1).toString().padStart(2, '0');
  return `${day}/${mon} ${hh}:${mm}`;
}

interface Props {
  sales: Sale[];
}

export default function RecentSalesTable({ sales }: Props) {
  const { format } = useCurrency();

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Invoice</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Store</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Customer</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Time</th>
            <th className="text-right px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Total</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Method</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Status</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr
              key={`recent-sale-${sale.id}`}
              className="border-b border-border hover:bg-muted/50 transition-colors duration-100 group"
            >
              <td className="px-4 py-3 font-mono text-xs text-primary font-medium whitespace-nowrap">
                {sale.invoice_number}
              </td>
              <td className="px-4 py-3 text-foreground whitespace-nowrap text-xs">
                {sale.store_name}
              </td>
              <td className="px-4 py-3 text-foreground whitespace-nowrap">
                <div>
                  <span className="font-medium text-xs">{sale.customer_name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap text-xs tabular-nums">
                {formatDate(sale.sale_date)}
              </td>
              <td className="px-4 py-3 text-right font-semibold tabular-nums text-foreground whitespace-nowrap text-xs">
                {format(sale.total_amount)}
              </td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap text-xs">
                {PAYMENT_METHOD_LABELS[sale.payment_method] ?? sale.payment_method}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <StatusBadge status={sale.payment_status} size="sm" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}