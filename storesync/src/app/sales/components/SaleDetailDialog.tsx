'use client';

import React from 'react';
import Modal from '@/components/ui/Modal';
import StatusBadge from '@/components/ui/StatusBadge';
import Icon from '@/components/ui/AppIcon';
import { useCurrency } from '@/lib/useCurrency';
import type { Sale } from '@/lib/mockData';

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cash: 'Cash',
  card: 'Card (POS)',
  bank_transfer: 'Bank Transfer',
  digital_wallet: 'e-Wallet',
  credit: 'Credit Account',
  split: 'Split Payment',
};

function formatDateTime(iso: string) {
  const d = new Date(iso);
  const day = d.getDate().toString().padStart(2, '0');
  const mon = (d.getMonth() + 1).toString().padStart(2, '0');
  const yr = d.getFullYear();
  const hh = d.getHours().toString().padStart(2, '0');
  const mm = d.getMinutes().toString().padStart(2, '0');
  return `${day}/${mon}/${yr} at ${hh}:${mm}`;
}

interface Props {
  sale: Sale | null;
  open: boolean;
  onClose: () => void;
}

export default function SaleDetailDialog({ sale, open, onClose }: Props) {
  const { format } = useCurrency();

  if (!sale) return null;

  const handlePrint = () => {
    // Backend integration: generate PDF via /api/sales/{id}/invoice or open print preview
    window.print();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Invoice — ${sale.invoice_number}`}
      subtitle={`${sale.store_name} · ${formatDateTime(sale.sale_date)}`}
      size="xl"
      footer={
        <div className="flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-secondary transition-all active:scale-95"
          >
            Close
          </button>
          <div className="flex items-center gap-2">
            <button
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-border hover:bg-secondary transition-all active:scale-95"
            >
              <Icon name="ArrowDownTrayIcon" size={14} />
              Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="btn-primary flex items-center gap-2 px-4 py-2 text-sm"
            >
              <Icon name="PrinterIcon" size={14} />
              Print Invoice
            </button>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Header info grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Store</p>
              <p className="text-sm font-semibold text-foreground">{sale.store_name}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Customer</p>
              <p className="text-sm font-semibold text-foreground">{sale.customer_name}</p>
              <p className="text-xs text-muted-foreground">{sale.customer_phone}</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Invoice Number</p>
              <p className="text-sm font-mono font-semibold text-primary">{sale.invoice_number}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Sale Date</p>
              <p className="text-sm font-medium text-foreground">{formatDateTime(sale.sale_date)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">Status</p>
              <StatusBadge status={sale.payment_status} />
            </div>
          </div>
        </div>

        {/* Line items */}
        <div>
          <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wide" style={{ letterSpacing: '0.07em' }}>
            Items Sold
          </p>
          <div className="border border-border rounded-lg overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="text-left px-4 py-2.5 font-medium text-muted-foreground">Product</th>
                  <th className="text-center px-4 py-2.5 font-medium text-muted-foreground w-16">Qty</th>
                  <th className="text-right px-4 py-2.5 font-medium text-muted-foreground w-28">Unit Price</th>
                  <th className="text-right px-4 py-2.5 font-medium text-muted-foreground w-24">Discount</th>
                  <th className="text-right px-4 py-2.5 font-medium text-muted-foreground w-28">Total</th>
                </tr>
              </thead>
              <tbody>
                {sale.items.map((item, idx) => (
                  <tr key={`detail-item-${sale.id}-${idx}`} className="border-b border-border last:border-0">
                    <td className="px-4 py-2.5">
                      <p className="font-medium text-foreground">{item.product_name}</p>
                    </td>
                    <td className="px-4 py-2.5 text-center text-foreground tabular-nums">{item.quantity}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-foreground">{format(item.unit_price)}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-red-500">
                      {item.discount > 0 ? `- ${format(item.discount)}` : '—'}
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums font-semibold text-foreground">{format(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Totals */}
        <div className="border border-border rounded-lg p-4 bg-muted/20 space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Subtotal</span>
            <span className="tabular-nums">{format(sale.subtotal)}</span>
          </div>
          {sale.discount_amount > 0 && (
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Discount</span>
              <span className="tabular-nums text-red-500">- {format(sale.discount_amount)}</span>
            </div>
          )}
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>VAT (7.5%)</span>
            <span className="tabular-nums">{format(sale.tax_amount)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-foreground border-t border-border pt-2">
            <span>Total Amount</span>
            <span className="tabular-nums">{format(sale.total_amount)}</span>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Amount Paid</span>
            <span className="tabular-nums text-green-600 font-medium">{format(sale.amount_paid)}</span>
          </div>
          {sale.balance_due > 0 && (
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-amber-700">Balance Due</span>
              <span className="tabular-nums text-amber-700">{format(sale.balance_due)}</span>
            </div>
          )}
        </div>

        {/* Payment method */}
        <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-muted/20">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
            <Icon name="CreditCardIcon" size={16} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Payment Method</p>
            <p className="text-sm font-medium text-foreground">
              {PAYMENT_METHOD_LABELS[sale.payment_method] ?? sale.payment_method}
            </p>
          </div>
        </div>

        {/* Notes */}
        {sale.notes && (
          <div className="p-3 rounded-lg border border-border bg-muted/20">
            <p className="text-xs text-muted-foreground mb-1">Notes</p>
            <p className="text-sm text-foreground">{sale.notes}</p>
          </div>
        )}
      </div>
    </Modal>
  );
}