'use client';

import React from 'react';
import StatusBadge from '@/components/ui/StatusBadge';
import { useCurrency } from '@/lib/useCurrency';
import type { PurchaseOrder } from '@/lib/mockData';

interface Props {
  pos: PurchaseOrder[];
}

export default function RecentPOsTable({ pos }: Props) {
  const { format } = useCurrency();

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">PO Number</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Store</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Supplier</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Expected</th>
            <th className="text-right px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Value</th>
            <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">Status</th>
          </tr>
        </thead>
        <tbody>
          {pos.map((po) => (
            <tr
              key={`recent-po-${po.id}`}
              className="border-b border-border hover:bg-muted/50 transition-colors duration-100"
            >
              <td className="px-4 py-3 font-mono text-xs text-primary font-medium whitespace-nowrap">
                {po.po_number}
              </td>
              <td className="px-4 py-3 text-foreground whitespace-nowrap text-xs">
                {po.store_name}
              </td>
              <td className="px-4 py-3 text-foreground whitespace-nowrap text-xs max-w-[160px] truncate">
                {po.supplier_name}
              </td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap text-xs tabular-nums">
                {po.expected_delivery}
              </td>
              <td className="px-4 py-3 text-right font-semibold tabular-nums text-foreground whitespace-nowrap text-xs">
                {format(po.total_amount)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <StatusBadge status={po.status} size="sm" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}