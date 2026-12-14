import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Clock, Layers } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import Modal from '../../components/Modal';

const DEFAULT_IMG =
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80';

export default function AdminCoursesPage() {
  const { courses, addCourse, updateCourse, deleteCourse } = useAppData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [form, setForm] = useState({
    title: '',
    category: 'Frontend',
    level: 'Noldan boshlab',
    duration: '6 oy',
    price: 1600000,
    groupsCount: 2,
    image: DEFAULT_IMG,
    description: '',
  });

  const openCreateModal = () => {
    setEditingCourse(null);
    setForm({
      title: '',
      category: 'Frontend',
      level: 'Noldan boshlab',
      duration: '6 oy',
      price: 1600000,
      groupsCount: 2,
      image: DEFAULT_IMG,
      description: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (course) => {
    setEditingCourse(course);
    setForm(course);
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      groupsCount: Number(form.groupsCount),
      image: form.image.trim() || DEFAULT_IMG,
    };

    if (editingCourse) {
      updateCourse(payload);
    } else {
      addCourse(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Kurslar Ro‘yxati
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            O‘quv markazidagi barcha kurslarni boshqarish (qo‘shish, tahrirlash,
            o‘chirish)
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] shadow-lg shadow-orange-500/25 hover:brightness-110 transition"
        >
          <Plus className="w-4 h-4" />
          Yangi kurs qo‘shish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="rounded-2xl overflow-hidden bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
          >
            <div>
              <div className="relative h-44">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-bold bg-[#FF6B00] text-white">
                  {course.category}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {course.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#FF6B00]" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#FF6B00]" />
                    {course.groupsCount} ta guruh
                  </span>
                </div>
                <p className="text-base font-extrabold text-[#FF6B00] pt-1">
                  {Number(course.price).toLocaleString('uz-UZ')} so‘m/oy
                </p>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50 dark:bg-[#0B0F19]/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                onClick={() => openEditModal(course)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-orange-500/10 text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition"
              >
                <Pencil className="w-3.5 h-3.5" />
                Tahrirlash
              </button>
              <button
                onClick={() => deleteCourse(course.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                O‘chirish
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCourse ? 'Kursni tahrirlash' : 'Yangi kurs qo‘shish'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Kurs nomi
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Yo‘nalish
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Mobile">Mobile</option>
                <option value="Python/AI">Python/AI</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Davomiyligi
              </label>
              <input
                type="text"
                required
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Oylik narx (so‘m)
              </label>
              <input
                type="number"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Guruhlar soni
              </label>
              <input
                type="number"
                required
                value={form.groupsCount}
                onChange={(e) =>
                  setForm({ ...form, groupsCount: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Rasm havolasi (URL)
            </label>
            <input
              type="url"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Qisqacha tavsif
            </label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C]"
          >
            Saqlash
          </button>
        </form>
      </Modal>
    </div>
  );
}