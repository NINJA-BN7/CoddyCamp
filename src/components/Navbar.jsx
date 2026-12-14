import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Code2, Menu, X, LogIn, LayoutDashboard } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Bosh sahifa' },
  { to: '/kurslar', label: 'Kurslar' },
  { to: '/coinshop', label: 'Coinshop' },
  { to: '/biz-haqimizda', label: 'Biz haqimizda' },
  { to: '/boglanish', label: 'Bog‘lanish' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white/85 dark:bg-[#0B0F19]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF9E2C] flex items-center justify-center text-white shadow-lg shadow-orange-500/30 group-hover:scale-105 transition">
            <Code2 className="w-6 h-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Coddy <span className="text-[#FF6B00]">Camp</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-orange-500/10 text-[#FF6B00]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#FF6B00] dark:hover:text-[#FF6B00]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            to={isAuthenticated ? '/admin' : '/login'}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] hover:brightness-110 shadow-lg shadow-orange-500/25 transition"
          >
            {isAuthenticated ? (
              <>
                <LayoutDashboard className="w-4 h-4" />
                Admin Panel
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                Kirish
              </>
            )}
          </Link>
        </div>

        {/* Mobile Buttons */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden px-4 pb-6 pt-2 bg-white dark:bg-[#0B0F19] border-b border-slate-200 dark:border-slate-800 space-y-2">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive
                    ? 'bg-[#FF6B00] text-white'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to={isAuthenticated ? '/admin' : '/login'}
            onClick={() => setMobileOpen(false)}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C]"
          >
            {isAuthenticated ? 'Admin Panel' : 'Kirish'}
          </Link>
        </div>
      )}
    </header>
  );
}