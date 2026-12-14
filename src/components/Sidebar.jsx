import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Code2,
  LayoutDashboard,
  BookOpen,
  Layers,
  GraduationCap,
  CreditCard,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Bosh sahifa', icon: LayoutDashboard, end: true },
  { to: '/admin/kurslar', label: 'Kurslar ro‘yxati', icon: BookOpen },
  { to: '/admin/guruhlar', label: 'Guruhlar ro‘yxati', icon: Layers },
  { to: '/admin/oquvchilar', label: 'O‘quvchilar ro‘yxati', icon: GraduationCap },
  { to: '/admin/tolovlar', label: 'To‘lovlar', icon: CreditCard },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-72 shrink-0 bg-white dark:bg-[#161D2F] border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between min-h-screen sticky top-0">
      <div>
        {/* Header */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF9E2C] flex items-center justify-center text-white shadow-md shadow-orange-500/30">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white block leading-none">
                Coddy <span className="text-[#FF6B00]">Camp</span>
              </span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Admin Panel
              </span>
            </div>
          </Link>
          <ThemeToggle />
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1.5">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] text-white shadow-lg shadow-orange-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-orange-500/10 hover:text-[#FF6B00]'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <Link
          to="/"
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/70 hover:text-[#FF6B00] transition"
        >
          <ExternalLink className="w-4 h-4" />
          Saytga qaytish
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-500/10 transition"
        >
          <LogOut className="w-4 h-4" />
          Chiqish
        </button>
      </div>
    </aside>
  );
}