'use client';
import React from 'react';
import AppLayout from '@/components/AppLayout';
import DashboardKpiCards from './components/DashboardKpiCards';
import RecentSalesTable from './components/RecentSalesTable';
import RecentPOsTable from './components/RecentPOsTable';
import LowStockPanel from './components/LowStockPanel';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import {
  STORES,
  RECENT_SALES,
  RECENT_POS,
  LOW_STOCK_ALERTS,
  DAILY_SALES_30,
} from '@/lib/mockData';

// Backend integration: replace mock data with API calls to fetch dashboard metrics
const SalesTrendChart = dynamic(() => import('./components/SalesTrendChart'), { ssr: false });
const StorePerformanceChart = dynamic(() => import('./components/StorePerformanceChart'), { ssr: false });

const TODAY_REVENUE = STORES?.reduce((sum, s) => sum + s?.revenue_today, 0);
const TODAY_SALES_COUNT = 41;

export default function DashboardPage() {
  return (
    <AppLayout
      pageTitle="Dashboard"
      pageSubtitle="Operations overview — 02 May 2026"
    >
      {/* KPI Cards */}
      <section className="mb-6">
        <DashboardKpiCards
          stores={STORES}
          todayRevenue={TODAY_REVENUE}
          todaySalesCount={TODAY_SALES_COUNT}
          lowStockAlerts={LOW_STOCK_ALERTS}
        />
      </section>
      {/* Charts Row */}
      <section className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2 gap-4 mb-6">
        {/* Sales Trend */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Sales Trend</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Last 30 days — all stores</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-lg">
              <Icon name="CalendarDaysIcon" size={13} />
              <span>Apr 3 – May 2</span>
            </div>
          </div>
          <SalesTrendChart data={DAILY_SALES_30} />
        </div>

        {/* Store Performance */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Store Performance</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Monthly revenue by store</p>
            </div>
            <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-lg">May 2026</span>
          </div>
          <StorePerformanceChart stores={STORES} />
        </div>
      </section>
      {/* Bottom Section: Recent Sales + POs + Low Stock */}
      <section className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
        {/* Recent Sales — spans 2 cols */}
        <div className="card xl:col-span-2 2xl:col-span-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Recent Sales</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Latest 8 transactions across all stores</p>
            </div>
            <Link
              href="/sales"
              className="flex items-center gap-1 text-xs text-primary font-medium hover:underline"
            >
              View all
              <Icon name="ArrowRightIcon" size={12} />
            </Link>
          </div>
          <RecentSalesTable sales={RECENT_SALES} />
        </div>

        {/* Right column: POs + Low Stock */}
        <div className="flex flex-col gap-4">
          {/* Recent POs */}
          <div className="card flex-1">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div>
                <h2 className="text-sm font-semibold text-foreground">Purchase Orders</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Recent 5 POs</p>
              </div>
              <Link
                href="/purchase-orders"
                className="flex items-center gap-1 text-xs text-primary font-medium hover:underline"
              >
                View all
                <Icon name="ArrowRightIcon" size={12} />
              </Link>
            </div>
            <RecentPOsTable pos={RECENT_POS} />
          </div>

          {/* Low Stock Alerts */}
          <div className="card">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div>
                <h2 className="text-sm font-semibold text-foreground">Low Stock Alerts</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{LOW_STOCK_ALERTS?.length} items need reorder</p>
              </div>
              <Link
                href="/inventory"
                className="flex items-center gap-1 text-xs text-primary font-medium hover:underline"
              >
                Manage
                <Icon name="ArrowRightIcon" size={12} />
              </Link>
            </div>
            <div className="p-4">
              <LowStockPanel alerts={LOW_STOCK_ALERTS} />
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}