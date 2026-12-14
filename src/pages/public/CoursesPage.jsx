import React, { useState } from 'react';
import { Search, Clock, BarChart3, CheckCircle2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import Modal from '../../components/Modal';

const CATEGORIES = [
  'Barchasi',
  'Frontend',
  'Backend',
  'UI/UX Design',
  'Mobile',
  'Python/AI',
];

export default function CoursesPage() {
  const { courses, addLead } = useAppData();
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [formData, setFormData] = useState({ fullName: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const filteredCourses = courses.filter((course) => {
    const matchesCat =
      selectedCategory === 'Barchasi' || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOpenModal = (course) => {
    setSelectedCourse(course);
    setSubmitted(false);
    setFormData({ fullName: '', phone: '' });
  };

  const handleEnroll = (e) => {
    e.preventDefault();
    addLead({
      fullName: formData.fullName,
      phone: formData.phone,
      course: selectedCourse.title,
      message: 'Kurs sahifasidan ro‘yxatdan o‘tdi',
    });
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
            O‘quv dasturlari
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-2">
            Barcha IT Kurslarimiz
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-3">
            O‘zingizga mos yo‘nalishni tanlang va amaliy loyihalar asosida
            zamonaviy kasb egasi bo‘ling.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] text-white shadow-lg shadow-orange-500/25'
                    : 'bg-slate-100 dark:bg-[#161D2F] text-slate-600 dark:text-slate-300 hover:border-[#FF6B00] border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kurs nomini qidiring..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B00]"
            />
          </div>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] transition-all flex flex-col shadow-sm"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-bold bg-[#FF6B00] text-white">
                  {course.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-3">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#FF6B00]" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-[#FF6B00]" />
                      {course.level}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {course.description}
                  </p>

                  {course.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {course.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Kurs narxi</span>
                    <span className="text-lg font-extrabold text-[#FF6B00]">
                      {course.price.toLocaleString('uz-UZ')} so‘m/oy
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenModal(course)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] hover:brightness-110 shadow-md shadow-orange-500/20 transition"
                  >
                    Batafsil / Yozilish
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enrollment Modal */}
      <Modal
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
        title={selectedCourse ? selectedCourse.title : ''}
      >
        {selectedCourse && !submitted ? (
          <form onSubmit={handleEnroll} className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {selectedCourse.description}
            </p>
            <div className="p-3.5 rounded-xl bg-orange-500/10 border border-orange-500/20 flex justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-300">
                Davomiyligi: <strong>{selectedCourse.duration}</strong>
              </span>
              <span className="font-bold text-[#FF6B00]">
                {selectedCourse.price.toLocaleString('uz-UZ')} so‘m/oy
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                Ism va familiyangiz
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder="Masalan: Azizbek Karimov"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                Telefon raqamingiz
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+998 90 123 45 67"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B00]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] hover:brightness-110 shadow-lg shadow-orange-500/25 transition"
            >
              Kursga yozilish
            </button>
          </form>
        ) : (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">
              Arizangiz qabul qilindi!
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Administratorlarimiz tez orada siz bilan bog‘lanib, birinchi bepul
              sinov darsi vaqtini ma’lum qilishadi.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}