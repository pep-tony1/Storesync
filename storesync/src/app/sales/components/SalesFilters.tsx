'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import type { PaymentStatus, PaymentMethod } from '@/lib/mockData';
import { STORES } from '@/lib/mockData';

export interface SalesFilterState {
  search: string;
  storeId: string;
  paymentStatus: PaymentStatus | '';
  paymentMethod: PaymentMethod | '';
  dateFrom: string;
  dateTo: string;
}

interface Props {
  filters: SalesFilterState;
  onChange: (f: SalesFilterState) => void;
  onNewSale: () => void;
}

export default function SalesFilters({ filters, onChange, onNewSale }: Props) {
  const set = (key: keyof SalesFilterState, value: string) =>
    onChange({ ...filters, [key]: value });

  return (
    <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-center mb-5">
      {/* Search */}
      <div className="relative flex-1 min-w-0">
        <Icon name="MagnifyingGlassIcon" size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          placeholder="Search invoice, customer, phone…"
          value={filters.search}
          onChange={(e) => set('search', e.target.value)}
          className="input-base pl-9"
        />
      </div>

      {/* Store filter */}
      <select
        value={filters.storeId}
        onChange={(e) => set('storeId', e.target.value)}
        className="input-base w-auto min-w-[150px]"
      >
        <option value="">All Stores</option>
        {STORES.map((s) => (
          <option key={`sf-store-${s.id}`} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      {/* Status filter */}
      <select
        value={filters.paymentStatus}
        onChange={(e) => set('paymentStatus', e.target.value)}
        className="input-base w-auto min-w-[130px]"
      >
        <option value="">All Statuses</option>
        <option value="paid">Paid</option>
        <option value="partial">Partial</option>
        <option value="credit">Credit</option>
        <option value="pending">Pending</option>
      </select>

      {/* Method filter */}
      <select
        value={filters.paymentMethod}
        onChange={(e) => set('paymentMethod', e.target.value)}
        className="input-base w-auto min-w-[140px]"
      >
        <option value="">All Methods</option>
        <option value="cash">Cash</option>
        <option value="card">Card</option>
        <option value="bank_transfer">Bank Transfer</option>
        <option value="digital_wallet">e-Wallet</option>
        <option value="credit">Credit</option>
        <option value="split">Split</option>
      </select>

      {/* Date range */}
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => set('dateFrom', e.target.value)}
          className="input-base w-auto"
        />
        <span className="text-muted-foreground text-sm">–</span>
        <input
          type="date"
          value={filters.dateTo}
          onChange={(e) => set('dateTo', e.target.value)}
          className="input-base w-auto"
        />
      </div>

      {/* New Sale CTA */}
      <button
        onClick={onNewSale}
        className="btn-primary flex items-center gap-2 px-4 py-2 text-sm shrink-0"
      >
        <Icon name="PlusIcon" size={16} />
        New Sale
      </button>
    </div>
  );
}