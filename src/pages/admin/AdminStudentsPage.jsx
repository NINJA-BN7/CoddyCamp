import React, { useState } from 'react';
import { Plus, Search, Coins } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import Modal from '../../components/Modal';

export default function AdminStudentsPage() {
  const { students, groups, addStudent, addCoinsToStudent } = useAppData();
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState('Barchasi');
  const [addModal, setAddModal] = useState(false);
  const [coinModalStudent, setCoinModalStudent] = useState(null);
  const [coinAmount, setCoinAmount] = useState(100);

  const [newStudent, setNewStudent] = useState({
    fullName: '',
    phone: '+998 ',
    group: groups[0]?.name || 'Frontend-14',
    coins: 150,
    paymentStatus: 'To‘langan',
  });

  const filtered = students.filter((st) => {
    const matchName =
      st.fullName.toLowerCase().includes(search.toLowerCase()) ||
      st.phone.includes(search);
    const matchGroup =
      groupFilter === 'Barchasi' || st.group === groupFilter;
    return matchName && matchGroup;
  });

  const handleCreateStudent = (e) => {
    e.preventDefault();
    addStudent(newStudent);
    setAddModal(false);
    setNewStudent({
      fullName: '',
      phone: '+998 ',
      group: groups[0]?.name || 'Frontend-14',
      coins: 150,
      paymentStatus: 'To‘langan',
    });
  };

  const handleGiveCoins = (e) => {
    e.preventDefault();
    addCoinsToStudent(coinModalStudent.id, coinAmount);
    setCoinModalStudent(null);
    setCoinAmount(100);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            O‘quvchilar Ro‘yxati
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            O‘quvchilar bazasi, to‘lov holati va Coddy Coin balansi
          </p>
        </div>
        <button
          onClick={() => setAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] shadow-lg shadow-orange-500/25"
        >
          <Plus className="w-4 h-4" />
          O‘quvchi qo‘shish
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Ism yoki telefon raqam bo‘yicha qidirish..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
          />
        </div>
        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
        >
          <option value="Barchasi">Barcha guruhlar</option>
          {groups.map((g) => (
            <option key={g.id} value={g.name}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500 bg-slate-50 dark:bg-[#0B0F19]/50">
                <th className="py-4 px-6">O‘quvchi</th>
                <th className="py-4 px-6">Telefon raqam</th>
                <th className="py-4 px-6">Guruh</th>
                <th className="py-4 px-6">Coin balansi</th>
                <th className="py-4 px-6">To‘lov holati</th>
                <th className="py-4 px-6 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {filtered.map((st) => (
                <tr
                  key={st.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={st.avatar}
                        alt={st.fullName}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <span className="font-bold text-slate-900 dark:text-white">
                        {st.fullName}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-600 dark:text-slate-400">
                    {st.phone}
                  </td>
                  <td className="py-4 px-6 font-bold text-[#FF6B00]">
                    {st.group}
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-[#FF6B00]">
                      <Coins className="w-4 h-4" />
                      {st.coins}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        st.paymentStatus === 'To‘langan'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : 'bg-red-500/15 text-red-500'
                      }`}
                    >
                      {st.paymentStatus}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => setCoinModalStudent(st)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-500/10 text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition"
                    >
                      <Coins className="w-3.5 h-3.5" />+ Coin berish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      <Modal
        isOpen={addModal}
        onClose={() => setAddModal(false)}
        title="Yangi o‘quvchi qo‘shish"
      >
        <form onSubmit={handleCreateStudent} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              F.I.Sh
            </label>
            <input
              type="text"
              required
              value={newStudent.fullName}
              onChange={(e) =>
                setNewStudent({ ...newStudent, fullName: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Telefon raqam
            </label>
            <input
              type="tel"
              required
              value={newStudent.phone}
              onChange={(e) =>
                setNewStudent({ ...newStudent, phone: e.target.value })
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
                value={newStudent.group}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, group: e.target.value })
                }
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
                To‘lov holati
              </label>
              <select
                value={newStudent.paymentStatus}
                onChange={(e) =>
                  setNewStudent({
                    ...newStudent,
                    paymentStatus: e.target.value,
                  })
                }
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
            Saqlash
          </button>
        </form>
      </Modal>

      {/* Award Coins Modal */}
      <Modal
        isOpen={!!coinModalStudent}
        onClose={() => setCoinModalStudent(null)}
        title="O‘quvchiga Coin berish"
        maxWidth="max-w-sm"
      >
        {coinModalStudent && (
          <form onSubmit={handleGiveCoins} className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <strong>{coinModalStudent.fullName}</strong> (joriy balans:{' '}
              <span className="text-[#FF6B00] font-bold">
                {coinModalStudent.coins} coin
              </span>
              )
            </p>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Qo‘shiladigan coin miqdori
              </label>
              <input
                type="number"
                min={10}
                step={10}
                required
                value={coinAmount}
                onChange={(e) => setCoinAmount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C]"
            >
              +{coinAmount} coin qo‘shish
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
}