import React from 'react';
import {
  Users,
  Layers,
  BookOpen,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useAppData } from '../../context/AppDataContext';
import { REVENUE_CHART_DATA } from '../../data/mockData';

export default function DashboardPage() {
  const { students, groups, courses, payments } = useAppData();

  const totalRevenue = payments.reduce((sum, p) => sum + Number(p.amount), 0);

  const METRICS = [
    {
      label: 'Jami o‘quvchilar',
      value: `${students.length + 259} ta`,
      growth: '+14.2%',
      icon: Users,
    },
    {
      label: 'Faol guruhlar',
      value: `${groups.length + 13} ta`,
      growth: '+8.5%',
      icon: Layers,
    },
    {
      label: 'Kurslar soni',
      value: `${courses.length} ta`,
      growth: '+2 yangi',
      icon: BookOpen,
    },
    {
      label: 'Oylik tushum',
      value: `${(totalRevenue / 1000000).toFixed(1)} mln so‘m`,
      growth: '+21.4%',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Boshqaruv Paneli (Dashboard)
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Coddy Camp o‘quv markazining asosiy ko‘rsatkichlari va statistikasi
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {METRICS.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] transition"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-orange-500/15 text-[#FF6B00] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500">
                  {m.growth}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-500">{m.label}</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                {m.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Chart + Recent Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Oylik tushum dinamikasi (mln so‘m)
            </h3>
            <p className="text-xs text-slate-500">So‘nggi 6 oylik ko‘rsatkich</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_CHART_DATA}>
                <defs>
                  <linearGradient id="orangeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#FF6B00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#161D2F',
                    borderColor: '#FF6B00',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="tushum"
                  stroke="#FF6B00"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#orangeGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            So‘nggi to‘lovlar
          </h3>
          <div className="space-y-3.5">
            {payments.slice(0, 5).map((pay) => (
              <div
                key={pay.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200/70 dark:border-slate-800 flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {pay.studentName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {pay.group} • {pay.method}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-extrabold text-[#FF6B00]">
                    +{Number(pay.amount).toLocaleString('uz-UZ')} so‘m
                  </p>
                  <span
                    className={`text-[11px] font-bold ${
                      pay.status === 'To‘langan'
                        ? 'text-emerald-500'
                        : 'text-amber-500'
                    }`}
                  >
                    {pay.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}