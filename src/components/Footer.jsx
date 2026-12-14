import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, MapPin, Phone, Send } from 'lucide-react';

function InstagramIcon({ className = 'w-4 h-4' }) {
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

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-[#080B13] border-t border-slate-200 dark:border-slate-800/80 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF9E2C] flex items-center justify-center text-white">
              <Code2 className="w-6 h-6" />
            </div>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white">
              Coddy <span className="text-[#FF6B00]">Camp</span>
            </span>
          </Link>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Zamonaviy kasblar va amaliy dasturlash bo‘yicha intensiv IT-bootcamp.
            Kelajak karyerangizni bugundan boshlang.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 dark:text-white mb-4">Sahifalar</h4>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/" className="hover:text-[#FF6B00]">Bosh sahifa</Link></li>
            <li><Link to="/kurslar" className="hover:text-[#FF6B00]">Kurslar</Link></li>
            <li><Link to="/coinshop" className="hover:text-[#FF6B00]">Coinshop</Link></li>
            <li><Link to="/biz-haqimizda" className="hover:text-[#FF6B00]">Biz haqimizda</Link></li>
            <li><Link to="/boglanish" className="hover:text-[#FF6B00]">Bog‘lanish</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 dark:text-white mb-4">Yo‘nalishlar</h4>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
            <li>Frontend React & Next.js</li>
            <li>Backend Node.js & NestJS</li>
            <li>UI/UX Dizayn</li>
            <li>Flutter Mobil Dasturlash</li>
            <li>Python, AI & Kiberxavfsizlik</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 dark:text-white mb-4">Aloqa</h4>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
              <span>Toshkent sh., Chilonzor tumani, Bunyodkor shoh ko‘chasi, 42-uy</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#FF6B00] shrink-0" />
              <span>+998 (71) 200-88-99</span>
            </li>
            <li className="flex items-center gap-3 pt-2">
              <a
                href="#telegram"
                className="p-2.5 rounded-xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                className="p-2.5 rounded-xl bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© 2026 Coddy Camp IT O‘quv Markazi. Barcha huquqlar himoyalangan.</p>
        <Link to="/login" className="hover:text-[#FF6B00]">
          Xodimlar uchun kirish
        </Link>
      </div>
    </footer>
  );
}