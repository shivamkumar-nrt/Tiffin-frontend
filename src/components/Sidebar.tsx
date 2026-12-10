'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useSidebar } from '@/context/SidebarContext';
import {
  LayoutDashboard,
  ClipboardList,
  CalendarCheck,
  ChefHat,
  PackageCheck,
  CreditCard,
  FileText,
  Users,
  History,
  PlusCircle,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  X,
  Megaphone
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { isAdmin } = useAuth();
  const { isCollapsed, toggleCollapse, isMobileOpen, closeMobile } = useSidebar();

  const adminNav = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Tiffin Requests', href: '/admin/requests', icon: ClipboardList },
    { name: 'Daily Consumption Log', href: '/admin/records', icon: CalendarCheck },
    { name: 'Menu Items', href: '/admin/menu', icon: ChefHat },
    { name: 'Combos & Thalis', href: '/admin/combos', icon: PackageCheck },
    { name: 'Balances & Payments', href: '/admin/payments', icon: CreditCard },
    { name: 'Invoices Center', href: '/admin/invoices', icon: FileText },
    { name: 'Broadcast & Alerts', href: '/admin/notifications', icon: Megaphone },
    { name: 'Users Directory', href: '/admin/employees', icon: Users },
    { name: 'Audit Logs', href: '/admin/audit', icon: History },
  ];

  const employeeNav = [
    { name: 'Overview', href: '/user', icon: LayoutDashboard },
    { name: 'Order Thali / Combo', href: '/user/request', icon: PlusCircle },
    { name: 'My Tiffin History', href: '/user/records', icon: CalendarCheck },
    { name: 'Payments & Invoices', href: '/user/invoices', icon: FileText },
  ];

  const navItems = isAdmin ? adminNav : employeeNav;

  return (
    <>
      {/* Desktop Persistent Docked Sidebar (Edge-to-Edge) */}
      <aside
        className={`hidden md:flex flex-col justify-between bg-ink-900 border-r border-stone-200 transition-[width,padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] z-30 ${
          isCollapsed ? 'w-16 p-2' : 'w-60 p-3'
        }`}
      >
        <div className="space-y-4">
          {/* Header & Collapse Toggle */}
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between px-2'} pt-1`}>
            {!isCollapsed && (
              <span className="text-[10px] uppercase text-stone-400">
                {isAdmin ? 'Administration' : 'My Account'}
              </span>
            )}
            <button
              onClick={toggleCollapse}
              title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
              className="p-1.5 rounded-sm text-stone-400 hover:text-stone-900 hover:bg-stone-100 transition-colors focus:outline-none"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Nav Items */}
          <nav className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  title={isCollapsed ? item.name : undefined}
                  className={`group relative flex items-center rounded-sm text-[13px] ${
                    isCollapsed ? 'justify-center p-2.5' : 'space-x-2.5 px-3 py-2'
                  } ${
                    isActive
                      ? 'bg-stone-100 text-stone-900 font-medium'
                      : 'rd-slide text-stone-500 hover:text-stone-900'
                  }`}
                >
                  {isActive && (
                    <span aria-hidden className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-gold-500 rd-tooltip" />
                  )}
                  <Icon
                    strokeWidth={1.75}
                    className={`shrink-0 w-4 h-4 transition-colors ${
                      isActive ? 'text-gold-500' : 'text-stone-400 group-hover:text-stone-900'
                    }`}
                  />
                  {!isCollapsed && <span className="truncate">{item.name}</span>}

                  {/* Floating Tooltip in Collapsed Mode */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-3 px-2.5 py-1 bg-ink-950 text-white text-xs rounded-sm opacity-0 translate-x-[-2px] group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none transition duration-150 z-50 whitespace-nowrap">
                      {item.name}
                      <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-4 border-transparent border-r-ink-950" />
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Card */}
        <div className="pt-3 border-t border-stone-200">
          {!isCollapsed ? (
            <div className="px-3 py-2 text-xs text-stone-500">
              <div className="flex items-center space-x-2 text-stone-900 font-medium mb-1">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-green-500" />
                </span>
                <span>All systems operational</span>
              </div>
              <p className="text-[10px] uppercase text-stone-400">Tiffin System v1.0</p>
            </div>
          ) : (
            <div className="flex justify-center py-2" title="All systems operational">
              <span className="w-2 h-2 rounded-full bg-green-500" />
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Drawer (Responsive Overlay) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={closeMobile}
          />

          {/* Slide-in Drawer */}
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-ink-900 border-r border-stone-200 shadow-2xl z-50 animate-in slide-in-from-left">
            <div className="p-4 border-b border-stone-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-sm bg-stone-900 flex items-center justify-center text-ink-900">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="font-medium text-stone-900 text-sm">
                  {isAdmin ? 'Admin Console' : 'Customer Portal'}
                </span>
              </div>
              <button
                onClick={closeMobile}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
              <div className="px-2 py-1 text-[10px] uppercase text-stone-400 mb-2">
                {isAdmin ? 'Administration Menu' : 'My Account Navigation'}
              </div>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={closeMobile}
                    className={`relative flex items-center space-x-2.5 px-3 py-2 rounded-sm text-[13px] ${
                      isActive
                        ? 'bg-stone-100 text-stone-900 font-medium'
                        : 'rd-slide text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    {isActive && <span aria-hidden className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-gold-500" />}
                    <Icon strokeWidth={1.75} className={`w-4 h-4 ${isActive ? 'text-gold-500' : 'text-stone-400'}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-stone-200 text-[10px] uppercase text-stone-400 text-center">
              Tiffin System &bull; Fast &bull; Secure &bull; Responsive
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;