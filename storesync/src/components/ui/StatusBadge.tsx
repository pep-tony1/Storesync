import React from 'react';


type BadgeVariant = 'paid' | 'partial' | 'pending' | 'credit' | 'active' | 'inactive' | 'under_maintenance' | 'draft' | 'sent' | 'confirmed' | 'received' | 'cancelled' | 'low' | 'critical';

const BADGE_STYLES: Record<BadgeVariant, string> = {
  paid: 'bg-green-100 text-green-700 border-green-200',
  partial: 'bg-amber-100 text-amber-700 border-amber-200',
  pending: 'bg-blue-100 text-blue-700 border-blue-200',
  credit: 'bg-purple-100 text-purple-700 border-purple-200',
  active: 'bg-green-100 text-green-700 border-green-200',
  inactive: 'bg-gray-100 text-gray-600 border-gray-200',
  under_maintenance: 'bg-amber-100 text-amber-700 border-amber-200',
  draft: 'bg-gray-100 text-gray-600 border-gray-200',
  sent: 'bg-blue-100 text-blue-700 border-blue-200',
  confirmed: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  received: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
  low: 'bg-amber-100 text-amber-700 border-amber-200',
  critical: 'bg-red-100 text-red-700 border-red-200',
};

const BADGE_LABELS: Record<BadgeVariant, string> = {
  paid: 'Paid',
  partial: 'Partial',
  pending: 'Pending',
  credit: 'Credit',
  active: 'Active',
  inactive: 'Inactive',
  under_maintenance: 'Maintenance',
  draft: 'Draft',
  sent: 'Sent',
  confirmed: 'Confirmed',
  received: 'Received',
  cancelled: 'Cancelled',
  low: 'Low Stock',
  critical: 'Critical',
};

interface StatusBadgeProps {
  status: BadgeVariant;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const style = BADGE_STYLES[status] ?? 'bg-gray-100 text-gray-600 border-gray-200';
  const label = BADGE_LABELS[status] ?? status;
  return (
    <span
      className={`inline-flex items-center border font-medium rounded-full ${style} ${
        size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'
      }`}
    >
      {label}
    </span>
  );
}