import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Flame,
  Users,
  Laptop,
  Coins,
  Briefcase,
  Clock,
  Award,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { HERO_IMAGE, TESTIMONIALS } from '../../data/mockData';
import { useAppData } from '../../context/AppDataContext';

const ADVANTAGES = [
  {
    icon: Users,
    title: 'Amaliyotchi Senior Mentorlar',
    desc: 'Uzum, Payme, Click va xalqaro IT kompaniyalarda ishlovchi tajribali dasturchilardan bilim oling.',
  },
  {
    icon: Laptop,
    title: '24/7 Zamonaviy Kovorking',
    desc: 'Darsdan tashqari vaqtlarda yuqori tezlikdagi internet va qulay muhitda jamoaviy loyihalar qiling.',
  },
  {
    icon: Coins,
    title: 'Geymifikatsiya va Coinshop',
    desc: 'Uy vazifalari va faollik uchun coinlar yig‘ing hamda ularni gadjet va brend merchlarga almashtiring.',
  },
  {
    icon: Briefcase,
    title: 'Karyera Markazi va Ishga Joylash',
    desc: 'Rezyume tuzish, GitHub portfolioni boyitish va hamkor IT kompaniyalarga suhbatlarga yo‘naltirish.',
  },
];

export default function HomePage() {
  const { courses } = useAppData();

  return (
    <div className="pt-20">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF6B00]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF6B00] text-xs font-bold uppercase tracking-wider">
              <Flame className="w-4 h-4" />
              To‘liq Amaliyot • Real Loyihalar • Sertifikat
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              IT karyerangizni{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C]">
                Coddy Camp
              </span>{' '}
              bilan boshlang!
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Noldan Junior+ darajasigacha intensiv Coding Bootcamp dasturi.
              Nazariyadan ko‘ra 80% real kod yozish, mentorlar nazorati va
              bitiruvda tayyor kuchli portfolio.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/boglanish"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] hover:brightness-110 shadow-xl shadow-orange-500/30 transition"
              >
                Kursga yozilish
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/kurslar"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] transition"
              >
                Kurslarni ko‘rish
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#FF6B00]" />
                Bepul birinchi sinov darsi
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#FF6B00]" />
                Bo‘lib to‘lash imkoniyati
              </span>
            </div>
          </div>

          {/* Right Hero Image + Floating Badges */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-orange-500/20 shadow-2xl">
              <img
                src={HERO_IMAGE}
                alt="Coddy Camp talabalari dasturlash jarayonida"
                className="w-full h-[430px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            </div>

            {/* Floating Stat Card 1 */}
            <div className="absolute -bottom-6 left-4 sm:left-8 px-5 py-4 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 shadow-xl flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-orange-500/15 text-[#FF6B00] flex items-center justify-center font-black">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xl font-black text-slate-900 dark:text-white">
                  1200+
                </p>
                <p className="text-xs font-semibold text-slate-500">
                  Muvaffaqiyatli bitiruvchilar
                </p>
              </div>
            </div>

            {/* Floating Stat Card 2 */}
            <div className="absolute -top-5 right-4 sm:right-6 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] text-white shadow-xl shadow-orange-500/30">
              <p className="text-xl font-black">92%</p>
              <p className="text-xs font-semibold opacity-95">Ishga joylashish</p>
            </div>
          </div>
        </div>
      </section>

      {/* AFZALLIKLARIMIZ */}
      <section className="py-20 bg-slate-50 dark:bg-[#0E1320]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              Nega aynan biz?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-2">
              Coddy Camp Afzalliklari
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] hover:-translate-y-1 transition-all shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF9E2C] text-white flex items-center justify-center mb-5 shadow-lg shadow-orange-500/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MASHHUR KURSLAR */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
                Talab yuqori kasblar
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-2">
                Mashhur Kurslarimiz
              </h2>
            </div>
            <Link
              to="/kurslar"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6B00] hover:underline"
            >
              Barcha kurslarni ko‘rish
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.slice(0, 3).map((course) => (
              <div
                key={course.id}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] transition-all shadow-sm flex flex-col"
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
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2">
                      <Clock className="w-4 h-4 text-[#FF6B00]" />
                      <span>Davomiyligi: {course.duration}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">Oylik to‘lov</span>
                      <span className="text-lg font-extrabold text-[#FF6B00]">
                        {course.price.toLocaleString('uz-UZ')} so‘m
                      </span>
                    </div>
                    <Link
                      to="/kurslar"
                      className="px-4 py-2.5 rounded-xl text-xs font-bold bg-orange-500/10 text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition"
                    >
                      Batafsil
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* O‘QUVCHILAR FIKRLARI */}
      <section className="py-20 bg-slate-50 dark:bg-[#0E1320]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              Bitiruvchilar tajribasi
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-2">
              O‘quvchilarimiz Fikrlari
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 space-y-4"
              >
                <div className="flex items-center gap-1 text-[#FF6B00]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  “{item.text}”
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#FF6B00]"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </h4>
                    <p className="text-xs font-medium text-[#FF6B00]">
                      {item.position}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}