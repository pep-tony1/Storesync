import React from 'react';
import AppLayout from '@/components/AppLayout';
import SalesPageClient from './components/SalesPageClient';
import { ALL_SALES } from '@/lib/mockData';

// Backend integration: replace ALL_SALES with fetch('/api/sales') server-side

export default function SalesPage() {
  return (
    <AppLayout
      pageTitle="Sales"
      pageSubtitle="Manage transactions, invoices, and payments across all stores"
    >
      <SalesPageClient initialSales={ALL_SALES} />
    </AppLayout>
  );
}