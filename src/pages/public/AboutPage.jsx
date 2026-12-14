import React from 'react';
import { GALLERY_IMAGES, MENTORS } from '../../data/mockData';

const STATS = [
  { value: '1200+', label: 'Bitiruvchilar' },
  { value: '92%', label: 'Ishga joylashish ko‘rsatkichi' },
  { value: '25+', label: 'Tajribali mentorlar' },
  { value: '40+', label: 'Hamkor IT kompaniyalar' },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Story & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              Biz haqimizda
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
              O‘zbekistondagi eng kuchli{' '}
              <span className="text-[#FF6B00]">amaliy IT ekotizimi</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              «Coddy Camp» IT o‘quv markazi 2021-yilda tashkil etilgan bo‘lib,
              asosiy maqsadimiz — yoshlarga quruq nazariya emas, balki xalqaro
              bozorda talab qilinadigan real muhandislik ko‘nikmalarini berishdir.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Har bir o‘quvchi dars davomida jamoaviy Agile muhitida ishlaydi,
              Git va Code Review madaniyatini o‘zlashtiradi hamda bitiruv
              kechasida o‘z startap yoki tijoriy loyihasini himoya qiladi.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src={GALLERY_IMAGES[0]}
              alt="O‘quv jarayoni"
              className="rounded-2xl h-64 w-full object-cover col-span-2 shadow-lg"
            />
            <img
              src={GALLERY_IMAGES[1]}
              alt="Kovorking zonasi"
              className="rounded-2xl h-44 w-full object-cover shadow-md"
            />
            <img
              src={GALLERY_IMAGES[2]}
              alt="Mentor bilan suhbat"
              className="rounded-2xl h-44 w-full object-cover shadow-md"
            />
          </div>
        </div>

        {/* Orange Gradient Stats Banner */}
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] text-white shadow-xl shadow-orange-500/20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STATS.map((st, idx) => (
            <div key={idx}>
              <p className="text-3xl sm:text-5xl font-black">{st.value}</p>
              <p className="text-sm font-semibold text-white/90 mt-1">
                {st.label}
              </p>
            </div>
          ))}
        </div>

        {/* Jamoamiz (Mentors) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              Kuchli mutaxassislar
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-2">
              Bizning Mentorlar Jamoasi
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MENTORS.map((mentor) => (
              <div
                key={mentor.id}
                className="rounded-2xl overflow-hidden bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] transition-all group"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={mentor.avatar}
                    alt={mentor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {mentor.name}
                  </h3>
                  <p className="text-xs font-bold text-[#FF6B00]">
                    {mentor.role}
                  </p>
                  <p className="text-xs text-slate-500">{mentor.experience}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {mentor.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-orange-500/10 text-[#FF6B00]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}