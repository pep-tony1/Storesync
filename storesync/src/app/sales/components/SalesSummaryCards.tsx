'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { useCurrency } from '@/lib/useCurrency';
import type { Sale } from '@/lib/mockData';

interface Props {
  sales: Sale[];
}

export default function SalesSummaryCards({ sales }: Props) {
  const { format } = useCurrency();

  const totalRevenue = sales.reduce((s, t) => s + t.total_amount, 0);
  const paidCount = sales.filter((s) => s.payment_status === 'paid').length;
  const partialCount = sales.filter((s) => s.payment_status === 'partial').length;
  const creditCount = sales.filter((s) => s.payment_status === 'credit').length;
  const outstandingBalance = sales
    .filter((s) => s.payment_status !== 'paid')
    .reduce((sum, s) => sum + s.balance_due, 0);

  const cards = [
    {
      id: 'sc-total',
      label: 'Total Revenue',
      value: format(totalRevenue),
      sub: `${sales.length} invoices`,
      icon: 'BanknotesIcon',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      id: 'sc-paid',
      label: 'Fully Paid',
      value: String(paidCount),
      sub: `${Math.round((paidCount / sales.length) * 100)}% of invoices`,
      icon: 'CheckCircleIcon',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      id: 'sc-partial',
      label: 'Partial / Pending',
      value: String(partialCount + creditCount),
      sub: `${format(outstandingBalance)} outstanding`,
      icon: 'ClockIcon',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card) => (
        <div key={card.id} className="card p-5 flex items-center gap-4">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}>
            <Icon name={card.icon as Parameters<typeof Icon>[0]['name']} size={22} className={card.iconColor} />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground tracking-wide mb-0.5" style={{ letterSpacing: '0.05em' }}>
              {card.label}
            </p>
            <p className="text-xl font-bold tabular-nums text-foreground">{card.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{card.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}