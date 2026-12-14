export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80';

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
];

export const INITIAL_COURSES = [
  {
    id: 1,
    title: 'Frontend React & Next.js Bootcamp',
    category: 'Frontend',
    level: 'Boshlang‘ichdan Pro gacha',
    duration: '6 oy',
    price: 1600000,
    groupsCount: 5,
    studentsCount: 78,
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    description:
      'HTML, CSS, Tailwind, JavaScript (ES6+), TypeScript, React va Next.js texnologiyalari asosida 10+ real veb-ilovalar yarating.',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 2,
    title: 'Backend Node.js & NestJS Arxitekturasi',
    category: 'Backend',
    level: 'O‘rta va Yuqori',
    duration: '6 oy',
    price: 1700000,
    groupsCount: 3,
    studentsCount: 44,
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    description:
      'Yuqori yuklamali serverlar, REST va GraphQL API, PostgreSQL, Redis, Docker hamda mikroservislar arxitekturasini o‘rganing.',
    tags: ['Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    id: 3,
    title: 'UI/UX Dizayn & Mahsulot Tahlili',
    category: 'UI/UX Design',
    level: 'Noldan boshlab',
    duration: '4 oy',
    price: 1400000,
    groupsCount: 4,
    studentsCount: 62,
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    description:
      'Figma, Dizayn tizimlari, User Flow, prototiplash va mobil hamda veb-ilovalar uchun zamonaviy interfeyslar yaratish.',
    tags: ['Figma', 'Design System', 'Prototyping'],
  },
  {
    id: 4,
    title: 'Flutter Kross-platforma Mobil Dasturlash',
    category: 'Mobile',
    level: 'Noldan boshlab',
    duration: '5 oy',
    price: 1650000,
    groupsCount: 2,
    studentsCount: 31,
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    description:
      'Bitta kod bazasi orqali iOS va Android uchun tezkor, animatsiyalarga boy mobil ilovalar ishlab chiqish.',
    tags: ['Dart', 'Flutter', 'Firebase'],
  },
  {
    id: 5,
    title: 'Python, AI & Kiberxavfsizlik Asoslari',
    category: 'Python/AI',
    level: 'Noldan boshlab',
    duration: '6 oy',
    price: 1800000,
    groupsCount: 3,
    studentsCount: 49,
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
    description:
      'Python dasturlash, sun’iy intellekt modellari integratsiyasi, ma’lumotlar tahlili va tizim xavfsizligi himoyasi.',
    tags: ['Python', 'AI / LLM', 'CyberSec'],
  },
];

export const INITIAL_GROUPS = [
  {
    id: 1,
    name: 'Frontend-14',
    course: 'Frontend React & Next.js Bootcamp',
    mentor: 'Sardorbek Qodirov',
    mentorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    schedule: 'Du / Chor / Ju — 18:30',
    studentsCount: 16,
    status: 'Faol',
  },
  {
    id: 2,
    name: 'Backend-09',
    course: 'Backend Node.js & NestJS Arxitekturasi',
    mentor: 'Jamshidbek Toshpo‘latov',
    mentorAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    schedule: 'Se / Pay / Sha — 19:00',
    studentsCount: 14,
    status: 'Faol',
  },
  {
    id: 3,
    name: 'UIUX-07',
    course: 'UI/UX Dizayn & Mahsulot Tahlili',
    mentor: 'Madina Karimova',
    mentorAvatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    schedule: 'Du / Chor / Ju — 15:00',
    studentsCount: 18,
    status: 'Faol',
  },
  {
    id: 4,
    name: 'PythonAI-05',
    course: 'Python, AI & Kiberxavfsizlik Asoslari',
    mentor: 'Otabek Rahmonov',
    mentorAvatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    schedule: 'Se / Pay / Sha — 17:00',
    studentsCount: 12,
    status: 'Yangi',
  },
];

export const INITIAL_STUDENTS = [
  {
    id: 1,
    fullName: 'Azizbek Karimov',
    phone: '+998 90 123 45 67',
    group: 'Frontend-14',
    coins: 1450,
    paymentStatus: 'To‘langan',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 2,
    fullName: 'Dilnoza Rustamova',
    phone: '+998 93 456 78 90',
    group: 'UIUX-07',
    coins: 980,
    paymentStatus: 'To‘langan',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 3,
    fullName: 'Jasurbek Tursunov',
    phone: '+998 99 777 11 22',
    group: 'Backend-09',
    coins: 620,
    paymentStatus: 'Qarzdor',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 4,
    fullName: 'Malika Ismoilova',
    phone: '+998 91 334 55 66',
    group: 'PythonAI-05',
    coins: 1250,
    paymentStatus: 'To‘langan',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 5,
    fullName: 'Bobur Mirzayev',
    phone: '+998 94 888 99 00',
    group: 'Frontend-14',
    coins: 510,
    paymentStatus: 'Qarzdor',
    avatar:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=250&q=80',
  },
];

export const INITIAL_PAYMENTS = [
  {
    id: 101,
    studentName: 'Azizbek Karimov',
    group: 'Frontend-14',
    amount: 1600000,
    date: '2026-12-10',
    method: 'Click/Payme',
    status: 'To‘langan',
  },
  {
    id: 102,
    studentName: 'Dilnoza Rustamova',
    group: 'UIUX-07',
    amount: 1400000,
    date: '2026-12-09',
    method: 'Plastik',
    status: 'To‘langan',
  },
  {
    id: 103,
    studentName: 'Jasurbek Tursunov',
    group: 'Backend-09',
    amount: 850000,
    date: '2026-12-08',
    method: 'Naqd',
    status: 'Qarzdor',
  },
  {
    id: 104,
    studentName: 'Malika Ismoilova',
    group: 'PythonAI-05',
    amount: 1800000,
    date: '2026-12-07',
    method: 'Click/Payme',
    status: 'To‘langan',
  },
];

export const INITIAL_COINSHOP = [
  {
    id: 1,
    name: 'Coddy Camp Oversize Hoodie',
    price: 1200,
    stock: 8,
    category: 'Kiyim',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Mexanik RGB Klaviatura',
    price: 1850,
    stock: 4,
    category: 'Gadjet',
    image:
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Simsiz ANC Quloqchinlar',
    price: 1500,
    stock: 6,
    category: 'Audio',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Noutbuk uchun IT Ryukzak',
    price: 1100,
    stock: 10,
    category: 'Aksessuar',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Coddy Camp Developer Futbolka',
    price: 550,
    stock: 19,
    category: 'Kiyim',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Aqlli Termokrujka (LED)',
    price: 450,
    stock: 15,
    category: 'Aksessuar',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
  },
];

export const MENTORS = [
  {
    id: 1,
    name: 'Sardorbek Qodirov',
    role: 'Senior Frontend Engineer',
    experience: '7+ yillik tajriba • Uzum Market',
    stack: ['React', 'Next.js', 'TypeScript'],
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 2,
    name: 'Madina Karimova',
    role: 'Lead Product Designer',
    experience: '6+ yillik tajriba • Payme',
    stack: ['Figma', 'UX Research', 'Design Systems'],
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 3,
    name: 'Jamshidbek Toshpo‘latov',
    role: 'Principal Backend Architect',
    experience: '8+ yillik tajriba • EPAM',
    stack: ['Node.js', 'Go', 'Kubernetes'],
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 4,
    name: 'Otabek Rahmonov',
    role: 'AI & CyberSecurity Lead',
    experience: '6+ yillik tajriba • FinTech Lab',
    stack: ['Python', 'PyTorch', 'PenTesting'],
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Bekzod Alimov',
    position: 'Frontend Developer @ Uzum Tech',
    text: 'Coddy Camp’dagi 6 oylik bootcamp hayotimni o‘zgartirdi. Har kuni real loyihalar ustida ishladik va bitirganimdan 3 hafta o‘tib ishga kirdim.',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 2,
    name: 'Sevara Nurmatova',
    position: 'UI/UX Designer @ Click',
    text: 'Mentorlar har bir uy vazifani batafsil tekshirib berishadi. Coinshop tizimi esa o‘qishga bo‘lgan motivatsiyani doim yuqori darajada ushlab turadi!',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 3,
    name: 'Shohrux Abdullayev',
    position: 'Backend Engineer @ MyTaxi',
    text: '24/7 kovorking zonasi va kuchli jamoaviy muhit tufayli kechasi ham kod yozib, portfoliom uchun 4 ta yirik loyiha tayyorladim.',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80',
  },
];

export const REVENUE_CHART_DATA = [
  { month: 'Iyul', tushum: 145 },
  { month: 'Avgust', tushum: 178 },
  { month: 'Sentabr', tushum: 215 },
  { month: 'Oktabr', tushum: 248 },
  { month: 'Noyabr', tushum: 289 },
  { month: 'Dekabr', tushum: 342 },
];