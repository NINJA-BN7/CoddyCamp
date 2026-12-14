import React, { useState } from 'react';
import { Phone, Send, MapPin, CheckCircle2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

function Instagram({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactPage() {
  const { courses, addLead } = useAppData();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    course: courses[0]?.title || '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addLead(form);
    setSent(true);
    setForm({
      fullName: '',
      phone: '',
      course: courses[0]?.title || '',
      message: '',
    });
  };

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
            Bog‘lanish
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-2">
            Savollaringiz bormi? Biz bilan bog‘laning
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-3">
            Bepul konsultatsiya va sinov darsiga yozilish uchun formani
            to‘ldiring.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 shadow-sm">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Xabaringiz muvaffaqiyatli yuborildi!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  Menejerlarimiz 15 daqiqa ichida ko‘rsatilgan telefon
                  raqamingizga qo‘ng‘iroq qilishadi.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#FF6B00]"
                >
                  Yana xabar yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                      Ismingiz
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Ismingizni kiriting"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                      Telefon raqam
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+998 90 123 45 67"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                    Kursni tanlang
                  </label>
                  <select
                    value={form.course}
                    onChange={(e) =>
                      setForm({ ...form, course: e.target.value })
                    }
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B00]"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                    Xabar
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="O‘zingizni qiziqtirgan savolni yozing..."
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] hover:brightness-110 shadow-lg shadow-orange-500/25 transition"
                >
                  Arizani yuborish
                </button>
              </form>
            )}
          </div>

          {/* Info Cards + Map */}
          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
                <Phone className="w-6 h-6 text-[#FF6B00] mb-3" />
                <p className="text-xs text-slate-400">Telefon raqam</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  +998 (71) 200-88-99
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
                <Send className="w-6 h-6 text-[#FF6B00] mb-3" />
                <p className="text-xs text-slate-400">Telegram</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  @coddycamp_uz
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
                <Instagram className="w-6 h-6 text-[#FF6B00] mb-3" />
                <p className="text-xs text-slate-400">Instagram</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  @coddycamp.uz
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800">
                <MapPin className="w-6 h-6 text-[#FF6B00] mb-3" />
                <p className="text-xs text-slate-400">Manzil</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  Toshkent, Chilonzor
                </p>
              </div>
            </div>

            {/* Stylized Interactive Map Card */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 relative h-64 flex items-center justify-center">
              <iframe
                title="Coddy Camp Xarita"
                src="https://www.openstreetmap.org/export/embed.html?bbox=69.195%2C41.275%2C69.235%2C41.298&layer=mapnik&marker=41.286%2C69.215"
                className="w-full h-full border-0 opacity-90"
              />
              <div className="absolute bottom-3 left-3 right-3 px-4 py-2.5 rounded-xl bg-white/95 dark:bg-[#161D2F]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900 dark:text-white">
                  Chilonzor tumani, Bunyodkor shoh ko‘chasi, 42
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#FF6B00] text-white font-bold">
                  09:00 – 21:00
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}