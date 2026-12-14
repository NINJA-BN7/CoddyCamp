import React, { useState } from 'react';
import { Plus, Calendar, Users } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import Modal from '../../components/Modal';

export default function AdminGroupsPage() {
  const { groups, courses, addGroup } = useAppData();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    course: courses[0]?.title || '',
    mentor: 'Sardorbek Qodirov',
    schedule: 'Du / Chor / Ju — 18:30',
    studentsCount: 15,
    status: 'Yangi',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    addGroup({ ...form, studentsCount: Number(form.studentsCount) });
    setModalOpen(false);
    setForm({
      name: '',
      course: courses[0]?.title || '',
      mentor: 'Sardorbek Qodirov',
      schedule: 'Du / Chor / Ju — 18:30',
      studentsCount: 15,
      status: 'Yangi',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Guruhlar Ro‘yxati
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Faol va yangi ochilayotgan o‘quv guruhlari jadvali
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] shadow-lg shadow-orange-500/25"
        >
          <Plus className="w-4 h-4" />
          Yangi guruh ochish
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500 bg-slate-50 dark:bg-[#0B0F19]/50">
                <th className="py-4 px-6">Guruh nomi</th>
                <th className="py-4 px-6">Kurs</th>
                <th className="py-4 px-6">Mentor</th>
                <th className="py-4 px-6">Dars kunlari va vaqti</th>
                <th className="py-4 px-6">O‘quvchilar</th>
                <th className="py-4 px-6">Holati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {groups.map((g) => (
                <tr
                  key={g.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition"
                >
                  <td className="py-4 px-6 font-extrabold text-[#FF6B00]">
                    {g.name}
                  </td>
                  <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white">
                    {g.course}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={g.mentorAvatar}
                        alt={g.mentor}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {g.mentor}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#FF6B00]" />
                      {g.schedule}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-slate-700 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#FF6B00]" />
                      {g.studentsCount} ta
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        g.status === 'Faol'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : 'bg-orange-500/15 text-[#FF6B00]'
                      }`}
                    >
                      {g.status}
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
        title="Yangi guruh yaratish"
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Guruh nomi
            </label>
            <input
              type="text"
              required
              placeholder="Masalan: Frontend-15"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Kurs
            </label>
            <select
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Mentor F.I.Sh
            </label>
            <input
              type="text"
              required
              value={form.mentor}
              onChange={(e) => setForm({ ...form, mentor: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Dars vaqti
              </label>
              <input
                type="text"
                required
                value={form.schedule}
                onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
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
                <option value="Yangi">Yangi</option>
                <option value="Faol">Faol</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C]"
          >
            Guruhni saqlash
          </button>
        </form>
      </Modal>
    </div>
  );
}