'use client';

import React, { useState, useMemo } from 'react';
import SalesSummaryCards from './SalesSummaryCards';
import SalesFilters, { type SalesFilterState } from './SalesFilters';
import SalesTable from './SalesTable';
import SalePagination from './SalePagination';
import BulkActionBar from './BulkActionBar';
import NewSaleDialog from './NewSaleDialog';
import SaleDetailDialog from './SaleDetailDialog';
import type { Sale } from '@/lib/mockData';

interface Props {
  initialSales: Sale[];
}

export default function SalesPageClient({ initialSales }: Props) {
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [filters, setFilters] = useState<SalesFilterState>({
    search: '',
    storeId: '',
    paymentStatus: '',
    paymentMethod: '',
    dateFrom: '',
    dateTo: '',
  });
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [newSaleOpen, setNewSaleOpen] = useState(false);
  const [viewSale, setViewSale] = useState<Sale | null>(null);

  const filtered = useMemo(() => {
    return sales.filter((s) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !s.invoice_number.toLowerCase().includes(q) &&
          !s.customer_name.toLowerCase().includes(q) &&
          !s.customer_phone.includes(q) &&
          !s.store_name.toLowerCase().includes(q)
        )
          return false;
      }
      if (filters.storeId && s.store_id !== filters.storeId) return false;
      if (filters.paymentStatus && s.payment_status !== filters.paymentStatus) return false;
      if (filters.paymentMethod && s.payment_method !== filters.paymentMethod) return false;
      if (filters.dateFrom) {
        const from = new Date(filters.dateFrom);
        if (new Date(s.sale_date) < from) return false;
      }
      if (filters.dateTo) {
        const to = new Date(filters.dateTo);
        to.setHours(23, 59, 59);
        if (new Date(s.sale_date) > to) return false;
      }
      return true;
    });
  }, [sales, filters]);

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleSelectId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === paginated.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginated.map((s) => s.id));
    }
  };

  const handleBulkDelete = () => {
    // Backend integration: DELETE /api/sales with ids array
    setSales((prev) => prev.filter((s) => !selectedIds.includes(s.id)));
    setSelectedIds([]);
  };

  const handleBulkExport = () => {
    // Backend integration: GET /api/sales/export?ids=...
    alert(`Exporting ${selectedIds.length} records…`);
  };

  const handleNewSaleSubmit = () => {
    // Backend integration: refetch sales list after new sale
    setNewSaleOpen(false);
  };

  return (
    <>
      <SalesSummaryCards sales={filtered} />

      <div className="card">
        <div className="px-5 py-4 border-b border-border">
          <SalesFilters
            filters={filters}
            onChange={(f) => { setFilters(f); setPage(1); }}
            onNewSale={() => setNewSaleOpen(true)}
          />

          {/* Last updated indicator */}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
            <span>Live data — last updated just now · {filtered.length} records found</span>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-12 h-12 rounded-xl bg-muted mx-auto flex items-center justify-center mb-3">
              <span className="text-2xl">🧾</span>
            </div>
            <p className="text-sm font-semibold text-foreground">No sales found</p>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto">
              No transactions match your current filters. Try adjusting the date range, store, or status.
            </p>
            <button
              onClick={() => setFilters({ search: '', storeId: '', paymentStatus: '', paymentMethod: '', dateFrom: '', dateTo: '' })}
              className="mt-3 text-xs text-primary font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <SalesTable
              sales={paginated}
              onView={(sale) => setViewSale(sale)}
              selectedIds={selectedIds}
              onSelectId={handleSelectId}
              onSelectAll={handleSelectAll}
            />
            <SalePagination
              total={filtered.length}
              page={page}
              perPage={perPage}
              onPage={setPage}
              onPerPage={setPerPage}
            />
          </>
        )}
      </div>

      <BulkActionBar
        count={selectedIds.length}
        onClear={() => setSelectedIds([])}
        onDelete={handleBulkDelete}
        onExport={handleBulkExport}
      />

      <NewSaleDialog
        open={newSaleOpen}
        onClose={() => setNewSaleOpen(false)}
        onSubmit={handleNewSaleSubmit}
      />

      <SaleDetailDialog
        sale={viewSale}
        open={viewSale !== null}
        onClose={() => setViewSale(null)}
      />
    </>
  );
}