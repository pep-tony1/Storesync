'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Props {
  count: number;
  onClear: () => void;
  onDelete: () => void;
  onExport: () => void;
}

export default function BulkActionBar({ count, onClear, onDelete, onExport }: Props) {
  if (count === 0) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-slide-up">
      <div className="flex items-center gap-3 bg-foreground text-card px-4 py-2.5 rounded-xl shadow-2xl">
        <span className="text-sm font-medium">{count} selected</span>
        <div className="w-px h-4 bg-white/20" />
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 text-sm hover:text-blue-300 transition-colors"
        >
          <Icon name="ArrowDownTrayIcon" size={14} />
          Export
        </button>
        <button
          onClick={onDelete}
          className="flex items-center gap-1.5 text-sm hover:text-red-400 transition-colors"
        >
          <Icon name="TrashIcon" size={14} />
          Delete
        </button>
        <button
          onClick={onClear}
          className="w-6 h-6 rounded-full hover:bg-white/10 flex items-center justify-center transition-all"
          aria-label="Clear selection"
        >
          <Icon name="XMarkIcon" size={14} />
        </button>
      </div>
    </div>
  );
}