'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TopBarProps {
  pageTitle: string;
  pageSubtitle?: string;
}

export default function TopBar({ pageTitle, pageSubtitle }: TopBarProps) {
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-NG', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'Africa/Lagos',
        })
      );
      setDateStr(
        now.toLocaleDateString('en-NG', {
          weekday: 'short',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          timeZone: 'Africa/Lagos',
        })
      );
    };
    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-card border-b border-border flex items-center px-6 lg:px-8 xl:px-10 gap-4 shrink-0">
      <div className="flex-1 min-w-0">
        <h1 className="text-lg font-semibold text-foreground truncate">{pageTitle}</h1>
        {pageSubtitle && (
          <p className="text-xs text-muted-foreground truncate">{pageSubtitle}</p>
        )}
      </div>

      {/* Date/time */}
      <div className="hidden md:flex flex-col items-end">
        <span className="text-sm font-medium text-foreground tabular-nums">{timeStr}</span>
        <span className="text-xs text-muted-foreground">{dateStr}</span>
      </div>

      {/* Notification bell */}
      <button className="relative w-9 h-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-all duration-150 active:scale-95">
        <Icon name="BellIcon" size={18} className="text-muted-foreground" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card" />
      </button>

      {/* Search */}
      <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-muted hover:bg-secondary text-muted-foreground text-sm transition-all duration-150 active:scale-95">
        <Icon name="MagnifyingGlassIcon" size={14} />
        <span>Search</span>
        <kbd className="ml-1 text-xs bg-secondary px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
      </button>

      {/* User avatar */}
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
          <span className="text-white text-xs font-semibold">AO</span>
        </div>
        <Icon name="ChevronDownIcon" size={14} className="text-muted-foreground group-hover:text-foreground transition-colors" />
      </div>
    </header>
  );
}