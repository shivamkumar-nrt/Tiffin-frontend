'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSidebar } from '@/context/SidebarContext';
import {
  Utensils,
  LogOut,
  CreditCard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import Link from 'next/link';
import NotificationBell from '@/components/NotificationBell';
import ExportMenu from '@/components/ExportMenu';
import ThemeToggle from '@/components/ThemeToggle';

export const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const { isCollapsed, toggleCollapse, toggleMobile } = useSidebar();

  return (
    <header className="sticky top-0 z-40 bg-ink-900/85 backdrop-blur-md border-b border-stone-200 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 items-center">
          {/* Brand & Mobile Hamburger & Collapse Button */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {user && (
              <>
                {/* Mobile Menu Toggle Button */}
                <button
                  type="button"
                  onClick={toggleMobile}
                  className="md:hidden p-2 rounded-sm text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition focus:outline-none"
                  aria-label="Toggle navigation drawer"
                >
                  <Menu className="w-5 h-5 text-stone-700" />
                </button>

                {/* Desktop Sidebar Collapse / Expand Button */}
                <button
                  type="button"
                  onClick={toggleCollapse}
                  className="hidden md:flex p-2 rounded-sm text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors focus:outline-none"
                  title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
                >
                  {isCollapsed ? (
                    <PanelLeftOpen strokeWidth={1.75} className="w-[18px] h-[18px]" />
                  ) : (
                    <PanelLeftClose strokeWidth={1.75} className="w-[18px] h-[18px]" />
                  )}
                </button>
              </>
            )}

            <Link href={isAdmin ? '/admin' : '/user'} className="flex items-center space-x-2.5 group">
              <div className="w-7 h-7 rounded-sm bg-stone-900 flex items-center justify-center text-ink-900 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-white">
                <Utensils strokeWidth={2} className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[15px] font-medium tracking-[-0.02em] text-stone-900">
                  Tiffin System
                </span>
                <span className="hidden sm:block text-[10px] uppercase text-stone-400 border-l border-stone-200 pl-2.5">
                  {isAdmin ? 'Admin Console' : 'Customer Portal'}
                </span>
              </div>
            </Link>
          </div>

          {/* User Info & Actions */}
          {user && (
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Outstanding Balance Pill for User */}
              {!isAdmin && (
                <div className="flex items-center space-x-1.5 px-2.5 py-1 border border-stone-200 rounded-sm text-xs text-stone-500">
                  <CreditCard strokeWidth={1.75} className="w-3.5 h-3.5 text-stone-400" />
                  <span className="hidden xs:inline">Due</span>
                  <span className="font-mono text-stone-900 font-medium">Rs. {Number(user.outstandingBalance || 0).toFixed(2)}</span>
                </div>
              )}

              <ThemeToggle />
              <ExportMenu />

              {/* Notification Center Bell */}
              <NotificationBell />

              {/* User Profile Tag */}
              <div className="flex items-center space-x-2.5 pl-2 sm:pl-3 border-l border-stone-200">
                <div className="w-7 h-7 rounded-full bg-gold-500 flex items-center justify-center text-white font-medium text-xs">
                  {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="hidden lg:block text-left">
                  <div className="text-xs font-medium text-stone-900 leading-tight truncate max-w-[140px]">{user.fullName}</div>
                  <div className="text-[10px] text-stone-400 truncate max-w-[140px]">{user.email}</div>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={logout}
                title="Log Out"
                className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-sm transition-colors"
              >
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;