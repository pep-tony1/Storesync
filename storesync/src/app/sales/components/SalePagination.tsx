'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Props {
  total: number;
  page: number;
  perPage: number;
  onPage: (p: number) => void;
  onPerPage: (n: number) => void;
}

export default function SalePagination({ total, page, perPage, onPage, onPerPage }: Props) {
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage + 1;
  const end = Math.min(page * perPage, total);

  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);
  const visible = pages.filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-border">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Showing {start}–{end} of {total}</span>
        <span className="text-border">|</span>
        <span>Rows per page:</span>
        <select
          value={perPage}
          onChange={(e) => { onPerPage(Number(e.target.value)); onPage(1); }}
          className="border border-border rounded-md px-2 py-1 text-xs bg-card text-foreground focus:outline-none focus:border-primary"
        >
          {[10, 25, 50, 100].map((n) => (
            <option key={`pp-${n}`} value={n}>{n}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPage(Math.max(1, page - 1))}
          disabled={page === 1}
          className="w-7 h-7 rounded-md border border-border flex items-center justify-center hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 active:scale-90"
          aria-label="Previous page"
        >
          <Icon name="ChevronLeftIcon" size={13} />
        </button>

        {visible.map((p, i, arr) => (
          <React.Fragment key={`page-${p}`}>
            {i > 0 && arr[i - 1] !== p - 1 && (
              <span className="w-7 h-7 flex items-center justify-center text-xs text-muted-foreground">…</span>
            )}
            <button
              onClick={() => onPage(p)}
              className={`w-7 h-7 rounded-md text-xs font-medium transition-all duration-150 active:scale-90 ${
                p === page
                  ? 'bg-primary text-white' :'border border-border hover:bg-secondary text-foreground'
              }`}
            >
              {p}
            </button>
          </React.Fragment>
        ))}

        <button
          onClick={() => onPage(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="w-7 h-7 rounded-md border border-border flex items-center justify-center hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 active:scale-90"
          aria-label="Next page"
        >
          <Icon name="ChevronRightIcon" size={13} />
        </button>
      </div>
    </div>
  );
}