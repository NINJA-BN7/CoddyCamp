import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import Modal from '../../components/Modal';

export default function AdminPaymentsPage() {
  const { payments, students, groups, addPayment } = useAppData();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    studentName: students[0]?.fullName || '',
    group: groups[0]?.name || 'Frontend-14',
    amount: 1600000,
    date: new Date().toISOString().split('T')[0],
    method: 'Click/Payme',
    status: 'To‘langan',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    addPayment({ ...form, amount: Number(form.amount) });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            To‘lovlar Tarixi
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Kurslar uchun amalga oshirilgan barcha moliyaviy tranzaksiyalar
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] shadow-lg shadow-orange-500/25"
        >
          <Plus className="w-4 h-4" />
          Yangi to‘lov qo‘shish
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500 bg-slate-50 dark:bg-[#0B0F19]/50">
                <th className="py-4 px-6">O‘quvchi</th>
                <th className="py-4 px-6">Guruh</th>
                <th className="py-4 px-6">Summa (UZS)</th>
                <th className="py-4 px-6">Sana</th>
                <th className="py-4 px-6">To‘lov turi</th>
                <th className="py-4 px-6">Holati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {payments.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition"
                >
                  <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">
                    {p.studentName}
                  </td>
                  <td className="py-4 px-6 font-semibold text-[#FF6B00]">
                    {p.group}
                  </td>
                  <td className="py-4 px-6 font-extrabold text-slate-900 dark:text-white">
                    {Number(p.amount).toLocaleString('uz-UZ')} so‘m
                  </td>
                  <td className="py-4 px-6 text-slate-500">{p.date}</td>
                  <td className="py-4 px-6">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {p.method}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        p.status === 'To‘langan'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : 'bg-red-500/15 text-red-500'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Yangi to‘lov kiritish"
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              O‘quvchi F.I.Sh
            </label>
            <input
              type="text"
              required
              value={form.studentName}
              onChange={(e) =>
                setForm({ ...form, studentName: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Guruh
              </label>
              <select
                value={form.group}
                onChange={(e) => setForm({ ...form, group: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              >
                {groups.map((g) => (
                  <option key={g.id} value={g.name}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Summa (so‘m)
              </label>
              <input
                type="number"
                required
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                To‘lov turi
              </label>
              <select
                value={form.method}
                onChange={(e) => setForm({ ...form, method: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              >
                <option value="Click/Payme">Click/Payme</option>
                <option value="Plastik">Plastik</option>
                <option value="Naqd">Naqd</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Holati
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              >
                <option value="To‘langan">To‘langan</option>
                <option value="Qarzdor">Qarzdor</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C]"
          >
            To‘lovni saqlash
          </button>
        </form>
      </Modal>
    </div>
  );
}