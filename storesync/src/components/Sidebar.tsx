'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

interface NavGroup {
  groupLabel?: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    items: [
      { label: 'Dashboard', href: '/', icon: 'HomeIcon' },
    ],
  },
  {
    groupLabel: 'Core',
    items: [
      { label: 'Sales', href: '/sales', icon: 'ShoppingCartIcon', badge: 3 },
      { label: 'Customers', href: '/customers', icon: 'UsersIcon' },
      { label: 'Inventory', href: '/inventory', icon: 'ArchiveBoxIcon', badge: 6 },
      { label: 'Products', href: '/products', icon: 'CubeIcon' },
      { label: 'Stores', href: '/stores', icon: 'BuildingStorefrontIcon' },
      { label: 'Purchase Orders', href: '/purchase-orders', icon: 'ClipboardDocumentListIcon' },
    ],
  },
  {
    groupLabel: 'Finance',
    items: [
      { label: 'Accounting', href: '/accounting', icon: 'CalculatorIcon' },
      { label: 'Reports', href: '/reports', icon: 'ChartBarIcon' },
    ],
  },
  {
    groupLabel: 'System',
    items: [
      { label: 'Superadmin', href: '/superadmin', icon: 'ShieldCheckIcon' },
      { label: 'User Roles', href: '/user-roles', icon: 'KeyIcon' },
      { label: 'Issue Log', href: '/issue-log', icon: 'ExclamationTriangleIcon', badge: 2 },
      { label: 'Settings', href: '/settings', icon: 'Cog6ToothIcon' },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className="sidebar-bg flex flex-col h-full transition-all duration-300 ease-in-out shrink-0 z-30"
      style={{ width: collapsed ? '64px' : '256px' }}
    >
      {/* Logo area */}
      <div
        className="flex items-center px-4 h-16 border-b"
        style={{ borderColor: 'var(--sidebar-border)' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <AppLogo size={32} />
          {!collapsed && (
            <span className="font-semibold text-white text-base tracking-tight truncate">
              StoreSync
            </span>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-3 px-2">
        {NAV_GROUPS.map((group, gi) => (
          <div key={`navgroup-${gi}`} className="mb-4">
            {group.groupLabel && !collapsed && (
              <p
                className="text-xs font-500 uppercase tracking-widest px-3 mb-1"
                style={{ color: 'var(--sidebar-text)', fontSize: '10px', letterSpacing: '0.1em', opacity: 0.6 }}
              >
                {group.groupLabel}
              </p>
            )}
            {group.items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={`nav-${item.href}`}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg mb-0.5 transition-all duration-150 group relative
                    ${isActive
                      ? 'sidebar-active-bg sidebar-text-active font-medium' :'sidebar-text sidebar-hover-bg'
                    }
                  `}
                >
                  <span className="shrink-0">
                    <Icon
                      name={item.icon as Parameters<typeof Icon>[0]['name']}
                      size={18}
                      variant={isActive ? 'solid' : 'outline'}
                      className={isActive ? 'text-blue-400' : ''}
                    />
                  </span>
                  {!collapsed && (
                    <span className="text-sm truncate flex-1">{item.label}</span>
                  )}
                  {!collapsed && item.badge !== undefined && (
                    <span className="text-xs font-semibold bg-blue-500 text-white rounded-full px-1.5 py-0.5 leading-none">
                      {item.badge}
                    </span>
                  )}
                  {collapsed && item.badge !== undefined && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Collapse toggle + user */}
      <div className="border-t pb-3 pt-2 px-2" style={{ borderColor: 'var(--sidebar-border)' }}>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex items-center gap-3 px-3 py-2 rounded-lg w-full sidebar-text sidebar-hover-bg transition-all duration-150"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Icon
            name={collapsed ? 'ChevronRightIcon' : 'ChevronLeftIcon'}
            size={18}
          />
          {!collapsed && <span className="text-sm">Collapse</span>}
        </button>
        <div
          className="flex items-center gap-3 px-3 py-2 mt-1 rounded-lg sidebar-hover-bg cursor-pointer transition-all duration-150"
        >
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
            <span className="text-white text-xs font-semibold">AO</span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-medium sidebar-text-active truncate">Adaeze Okonkwo</p>
              <p className="text-xs truncate" style={{ color: 'var(--sidebar-text)', opacity: 0.6 }}>
                Store Manager
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}