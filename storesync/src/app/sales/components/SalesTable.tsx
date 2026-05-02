'use client';

import React, { useState } from 'react';
import StatusBadge from '@/components/ui/StatusBadge';
import { useCurrency } from '@/lib/useCurrency';
import Icon from '@/components/ui/AppIcon';
import type { Sale } from '@/lib/mockData';

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cash: 'Cash',
  card: 'Card',
  bank_transfer: 'Bank Transfer',
  digital_wallet: 'e-Wallet',
  credit: 'Credit',
  split: 'Split',
};

function formatDateTime(iso: string) {
  const d = new Date(iso);
  const day = d.getDate().toString().padStart(2, '0');
  const mon = (d.getMonth() + 1).toString().padStart(2, '0');
  const yr = d.getFullYear();
  const hh = d.getHours().toString().padStart(2, '0');
  const mm = d.getMinutes().toString().padStart(2, '0');
  return `${day}/${mon}/${yr} ${hh}:${mm}`;
}

type SortKey = 'invoice_number' | 'sale_date' | 'total_amount';

interface Props {
  sales: Sale[];
  onView: (sale: Sale) => void;
  selectedIds: string[];
  onSelectId: (id: string) => void;
  onSelectAll: () => void;
}

export default function SalesTable({ sales, onView, selectedIds, onSelectId, onSelectAll }: Props) {
  const { format } = useCurrency();
  const [sortKey, setSortKey] = useState<SortKey>('sale_date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('desc'); }
  };

  const sorted = [...sales].sort((a, b) => {
    let av: string | number = a[sortKey];
    let bv: string | number = b[sortKey];
    if (typeof av === 'string') av = av.toLowerCase();
    if (typeof bv === 'string') bv = bv.toLowerCase();
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const allSelected = sales.length > 0 && selectedIds.length === sales.length;

  const SortIcon = ({ col }: { col: SortKey }) => (
    <span className="ml-1 inline-flex flex-col gap-0 leading-none">
      <Icon
        name="ChevronUpIcon"
        size={10}
        className={sortKey === col && sortDir === 'asc' ? 'text-primary' : 'text-muted-foreground/40'}
      />
      <Icon
        name="ChevronDownIcon"
        size={10}
        className={sortKey === col && sortDir === 'desc' ? 'text-primary' : 'text-muted-foreground/40'}
      />
    </span>
  );

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            <th className="px-4 py-3 w-10">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={onSelectAll}
                className="rounded border-border"
                aria-label="Select all"
              />
            </th>
            <th
              className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap cursor-pointer select-none hover:text-foreground"
              onClick={() => handleSort('invoice_number')}
            >
              Invoice <SortIcon col="invoice_number" />
            </th>
            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Store</th>
            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Customer</th>
            <th
              className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap cursor-pointer select-none hover:text-foreground"
              onClick={() => handleSort('sale_date')}
            >
              Date <SortIcon col="sale_date" />
            </th>
            <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Items</th>
            <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Subtotal</th>
            <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">VAT</th>
            <th
              className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap cursor-pointer select-none hover:text-foreground"
              onClick={() => handleSort('total_amount')}
            >
              Total <SortIcon col="total_amount" />
            </th>
            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Method</th>
            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Status</th>
            <th className="px-4 py-3 w-20" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((sale, rowIdx) => {
            const isSelected = selectedIds.includes(sale.id);
            return (
              <tr
                key={`sales-row-${sale.id}`}
                className={`border-b border-border transition-colors duration-100 group ${
                  isSelected ? 'bg-blue-50' : rowIdx % 2 === 0 ? 'bg-white' : 'bg-muted/20'
                } hover:bg-blue-50/60`}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onSelectId(sale.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="px-4 py-3 font-mono text-xs text-primary font-medium whitespace-nowrap">
                  {sale.invoice_number}
                </td>
                <td className="px-4 py-3 text-xs text-foreground whitespace-nowrap">
                  {sale.store_name}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <p className="text-xs font-medium text-foreground">{sale.customer_name}</p>
                  <p className="text-xs text-muted-foreground">{sale.customer_phone}</p>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap tabular-nums">
                  {formatDateTime(sale.sale_date)}
                </td>
                <td className="px-4 py-3 text-center text-xs text-foreground">
                  {sale.items.length}
                </td>
                <td className="px-4 py-3 text-right text-xs tabular-nums text-foreground whitespace-nowrap">
                  {format(sale.subtotal)}
                </td>
                <td className="px-4 py-3 text-right text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                  {format(sale.tax_amount)}
                </td>
                <td className="px-4 py-3 text-right text-sm font-semibold tabular-nums text-foreground whitespace-nowrap">
                  {format(sale.total_amount)}
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                  {PAYMENT_METHOD_LABELS[sale.payment_method] ?? sale.payment_method}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StatusBadge status={sale.payment_status} size="sm" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <button
                      onClick={() => onView(sale)}
                      title="View invoice details"
                      className="w-7 h-7 rounded-md hover:bg-blue-100 flex items-center justify-center transition-all duration-150 active:scale-90"
                      aria-label="View details"
                    >
                      <Icon name="EyeIcon" size={14} className="text-primary" />
                    </button>
                    <button
                      title="Print invoice"
                      className="w-7 h-7 rounded-md hover:bg-gray-100 flex items-center justify-center transition-all duration-150 active:scale-90"
                      aria-label="Print invoice"
                    >
                      <Icon name="PrinterIcon" size={14} className="text-muted-foreground" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}