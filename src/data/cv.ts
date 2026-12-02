import type { Lang } from '../i18n';

/** A string that exists in both site languages. */
export type Localized = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;

export interface CvProject {
  name: string;
  /** Short label used on the CV. */
  tagline: Localized;
  /** One or two sentences for the portfolio page. */
  blurb: Localized;
  bullets: LocalizedList;
  stack: string[];
  link?: string;
  repo?: string;
  year?: string;
}

export interface CvEntry {
  role: Localized;
  org: Localized;
  period: Localized;
  detail?: Localized;
}

export interface CvEducation {
  school: string;
  degree: Localized;
  period: Localized;
  detail?: Localized;
}

export const profile = {
  name: 'Muhammad Yusuf Sintara',
  alias: 'Keinan',
  title: {
    id: 'Mahasiswa Teknik Komputer',
    en: 'Computer Engineering Student',
  } satisfies Localized,
  location: 'Indonesia',
  email: 'yusufkerjasintara@gmail.com',
  summary: {
    en: 'Computer engineering student at Universitas Diponegoro (GPA 3.94/4.00) who builds web applications and applied AI tools: a Gemini agent pipeline that plans and verifies a user goal, a TensorFlow model that scores automation risk by role, a circuit simulator in Python. Works in TypeScript and Python, with React and Next.js on the front end, Node and FastAPI services behind, Postgres underneath. Looking for an internship on a team that ships.',
    id: 'Mahasiswa Teknik Komputer Universitas Diponegoro (IPK 3.94/4.00) yang membangun aplikasi web dan alat AI terapan: pipeline agent Gemini yang menyusun rencana dan memverifikasi tujuan pengguna, model TensorFlow yang menilai risiko otomasi per peran, simulator rangkaian di Python. Bekerja dengan TypeScript dan Python, React dan Next.js di frontend, layanan Node dan FastAPI di belakang, Postgres sebagai basis data. Mencari magang di tim yang benar-benar mengirim produk.',
  } satisfies Localized,
  links: {
    github: 'https://github.com/keinan21',
    linkedin: 'https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/',
    instagram: 'https://instagram.com/keinan_2117',
  },
};

export const skills: { label: Localized; items: string[] }[] = [
  {
    label: { id: 'Bahasa', en: 'Languages' },
    items: ['TypeScript', 'Python', 'JavaScript', 'SQL'],
  },
  {
    label: { id: 'Frontend', en: 'Frontend' },
    items: ['React', 'Next.js', 'Astro', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    label: { id: 'Backend', en: 'Backend' },
    items: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    label: { id: 'Data', en: 'Data' },
    items: ['Prisma', 'PostgreSQL', 'Supabase'],
  },
  {
    label: { id: 'AI & tools', en: 'AI & tools' },
    items: ['Google Gemini API', 'TensorFlow', 'FastAPI', 'Git', 'Linux'],
  },
];

/**
 * Add real roles here. Example shape:
 * { role: { id: '...', en: '...' }, org: { id: '...', en: '...' },
 *   period: { id: '...', en: '...' }, detail: { id: '...', en: '...' } }
 * Leave the array empty until you have real entries — nothing is invented for you.
 */
export const experience: CvEntry[] = [
  {
    role: {
      id: 'Asisten Praktikum Pemrograman Dasar',
      en: 'Teaching Assistant, Introduction to Programming',
    },
    org: {
      id: 'Teknik Komputer, Universitas Diponegoro',
      en: 'Computer Engineering, Universitas Diponegoro',
    },
    period: {
      id: '2026 – sekarang',
      en: '2026 – Present',
    },
    detail: {
      id: 'Menyusun modul praktikum Pemrograman Berorientasi Objek (OOP II): empat pilar OOP (enkapsulasi, pewarisan, polimorfisme, abstraksi) dan implementasinya di Python, PHP, C++, serta Java. Modul ini menjadi acuan mahasiswa selama sesi praktikum.',
      en: 'Wrote the lab module for Object-Oriented Programming (OOP II): the four pillars of OOP (encapsulation, inheritance, polymorphism, abstraction) and how each is implemented in Python, PHP, C++, and Java. Students use it as the reference during lab sessions.',
    },
  },
  {
    role: {
      id: 'Peserta Full-Stack Web Developer, Coding Camp 2026',
      en: 'Full-Stack Web Developer, Coding Camp 2026',
    },
    org: {
      id: 'Dicoding × DBS Foundation',
      en: 'Dicoding × DBS Foundation',
    },
    period: {
      id: 'Feb – Jul 2026',
      en: 'Feb – Jul 2026',
    },
    detail: {
      id: 'Lulus penuh pada learning path Full-Stack Web Developer. Capstone WorkSafe AI saya kerjakan bersama tim CC26-PRU416, dari perancangan model sampai deployment.',
      en: 'Completed the Full-Stack Web Developer learning path. I built the WorkSafe AI capstone with team CC26-PRU416, from model design through to deployment.',
    },
  },
];

export const projects: CvProject[] = [
  {
    name: 'Sana',
    tagline: {
      id: 'Agen Gemini yang mengubah satu tujuan jadi rencana, lalu memeriksa tiap langkah selesai terhadap bukti yang kamu unggah. Masuk 10 besar hackathon Gen AI Academy APAC 2026.',
      en: 'A Gemini agent that turns one goal into a plan, then checks each finished step against the evidence you upload. Top 10 at the Gen AI Academy APAC 2026 hackathon.',
    },
    blurb: {
      en: 'An AI execution assistant. Give it one end goal and Sana researches the requirements, writes the roadmap, then validates each finished step against the evidence you upload.',
      id: 'Asisten eksekusi berbasis AI. Masukkan satu tujuan akhir, Sana meriset kebutuhan, menyusun peta jalan, lalu memvalidasi tiap langkah selesai lewat bukti yang kamu unggah.',
    },
    bullets: {
      en: [
        'Built a three-stage Gemini agent pipeline (research, curation, link verification) that turns a user goal into a structured, verifiable plan.',
        'Added a proof-of-work verifier so completed goals are checked against evidence instead of self-reported.',
        'Shipped as a full-stack Next.js application with Prisma and a relational database.',
      ],
      id: [
        'Membangun pipeline agent Gemini tiga tahap (riset, kurasi, verifikasi tautan) yang mengubah tujuan pengguna menjadi rencana terstruktur yang bisa diverifikasi.',
        'Menambahkan verifier proof-of-work agar tujuan yang selesai diperiksa terhadap bukti, bukan laporan sendiri.',
        'Dirilis sebagai aplikasi full-stack Next.js dengan Prisma dan basis data relasional.',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'Gemini AI'],
    year: '2026',
    link: 'https://sana.is-a-fullstack.dev/',
    repo: 'https://github.com/keinan21/Sana',
  },
  {
    name: 'WorkSafe AI',
    tagline: {
      id: 'Model TensorFlow yang memetakan profil kompetensi sebuah profesi, memberi skor risiko digantikan AI, lalu menyarankan jalur pelatihan ulang. Proyek akhir Coding Camp 2026 bersama tim CC26-PRU416.',
      en: 'A TensorFlow model that maps a profession\'s competency profile, scores the risk of being replaced by AI, then suggests reskilling paths. Final project for Coding Camp 2026 with team CC26-PRU416.',
    },
    blurb: {
      en: 'A career-exposure platform for automation. It maps a profession\'s competency profile to score the risk of being replaced by AI, then recommends reskilling paths that keep the role competitive.',
      id: 'Platform analisis kerentanan karier terhadap otomasi. Memetakan profil kompetensi sebuah profesi untuk mengukur risiko tergantikan AI, lalu merekomendasikan jalur reskilling yang relevan.',
    },
    bullets: {
      en: [
        'Scored automation exposure per role by mapping competency profiles through a TensorFlow model.',
        'Added per-role reskilling recommendations, served from a FastAPI service to a React and Express front end.',
        'Deployed on Vercel, with Supabase handling authentication and data.',
      ],
      id: [
        'Menilai eksposur otomasi per peran dengan memetakan profil kompetensi melalui model TensorFlow.',
        'Menambahkan rekomendasi reskilling per peran, disajikan dari layanan FastAPI ke frontend React dan Express.',
        'Di-deploy di Vercel, dengan Supabase menangani autentikasi dan data.',
      ],
    },
    stack: ['React', 'Express', 'FastAPI', 'TensorFlow', 'Supabase'],
    year: '2026',
    link: 'https://work-safe-ai.vercel.app/',
    repo: 'https://github.com/keinan21/WorkSafe-AI-Fullstack',
  },
  {
    name: 'Rohis Announcement',
    tagline: {
      id: 'Papan pengumuman cetak diganti pencarian nama. Pendaftar melihat hasil seleksinya sendiri tanpa antre, dan pengurus Rohis SMA 2 Semarang masih memakainya sampai sekarang.',
      en: 'A printed results board replaced by name search. Applicants check their own selection result without queuing, and the Rohis committee at SMA 2 Semarang still uses it.',
    },
    blurb: {
      en: 'A web lookup that replaced the printed results board for a school selection. Applicants check their own result by name in a single search.',
      id: 'Pencarian hasil seleksi berbasis web yang menggantikan papan pengumuman cetak. Pendaftar mengecek hasilnya sendiri lewat pencarian nama, cukup sekali cari.',
    },
    bullets: {
      en: [
        'Replaced a manual announcement list with a name-based lookup so applicants check their own result.',
        'Built the Express and Postgres API behind a React front end; used by real applicants.',
      ],
      id: [
        'Menggantikan daftar pengumuman manual dengan pencarian berbasis nama agar pendaftar memeriksa hasilnya sendiri.',
        'Membangun API Express dan Postgres di balik frontend React, dipakai pendaftar sungguhan.',
      ],
    },
    stack: ['React', 'Express', 'Neon Postgres'],
    year: '2026',
    repo: 'https://github.com/keinan21/PENGUMUMAN-SELEKSI-ROHIS-SMANDA',
  },
  {
    name: 'RLC Simulation',
    tagline: {
      id: 'Aplikasi desktop yang menghitung respons transien dan frekuensi rangkaian RLC seri, lalu menggambar ulang kurva tegangan, arus, dan daya begitu satu nilai komponen diubah. Tugas akhir Pemrograman Dasar, nilai 95.',
      en: 'A desktop app that computes the transient and frequency response of a series RLC circuit and redraws voltage, current and power curves the moment a component value changes. Final project for Introduction to Programming, graded 95.',
    },
    blurb: {
      en: 'An interactive desktop app for the transient and frequency response of a series RLC circuit. Voltage, current, and power curves redraw the moment a component value changes.',
      id: 'Aplikasi desktop interaktif untuk respons transien dan frekuensi rangkaian RLC seri. Kurva tegangan, arus, dan daya digambar ulang begitu nilai komponennya diubah.',
    },
    bullets: {
      en: [
        'Built a Python and Tkinter application that plots voltage, current and power for series RLC circuits.',
        'Computed phasor values with NumPy and rendered the graphs with Matplotlib.',
      ],
      id: [
        'Membangun aplikasi Python dan Tkinter yang memplot tegangan, arus, dan daya untuk rangkaian RLC seri.',
        'Menghitung nilai fasor dengan NumPy dan merender grafiknya dengan Matplotlib.',
      ],
    },
    stack: ['Python', 'Tkinter', 'NumPy', 'Matplotlib'],
    year: '2025',
    repo: 'https://github.com/keinan21/TA_PROGDAS_Muhammad-Yusuf-Sintara_21120125130067_Simulasi-Grafik-Interaktif-Rangkaian-RLC',
  },
];

export const education: CvEducation[] = [
  {
    school: 'Universitas Diponegoro',
    degree: {
      id: 'S1 Teknik Komputer',
      en: 'B.Eng. Computer Engineering',
    },
    period: {
      id: '2025 – sekarang',
      en: '2025 – Present',
    },
    detail: {
      id: 'IPK 3.94 / 4.00 per semester 3. Kurikulum program studi membagi perkuliahan ke empat peminatan: embedded system, software system, multimedia system, dan network system engineering.',
      en: 'GPA 3.94 / 4.00 through semester 3. The curriculum is split into four specializations: embedded systems, software systems, multimedia systems, and network system engineering.',
    },
  },
];

export interface CvAward {
  title: Localized;
  org: string;
  period: Localized;
  detail?: Localized;
}

export const awards: CvAward[] = [
  {
    title: {
      id: '10 Besar Hackathon Gen AI Academy APAC 2026',
      en: 'Top 10, Gen AI Academy APAC 2026 Hackathon',
    },
    org: 'Google Cloud × Hack2skill',
    period: { id: 'Agu 2026', en: 'Aug 2026' },
    detail: {
      id: 'Cohort 2. Sana, agen AI berbasis Gemini untuk menyusun rencana dan memvalidasi tiap langkah selesai, membawa saya ke 10 besar tingkat Asia Pasifik.',
      en: 'Cohort 2. Sana, a Gemini-based AI agent that plans and validates finished steps, took me into the Asia-Pacific top 10.',
    },
  },
  {
    title: {
      id: 'Sertifikat UKBI, skor 720 (Sangat Unggul)',
      en: 'UKBI certificate, score 720 (Sangat Unggul)',
    },
    org: 'Badan Pengembangan dan Pembinaan Bahasa',
    period: { id: 'Jul 2026', en: 'Jul 2026' },
    detail: {
      id: 'Uji Kemahiran Berbahasa Indonesia, berlaku sampai Juli 2028. Skor tertinggi ada di seksi merespons kaidah, yaitu 800.',
      en: 'Indonesian language proficiency test, valid until July 2028. The highest section is responding to language rules, at 800.',
    },
  },
  {
    title: {
      id: 'Pemenang CTF in Data, Campus Data Week 2026',
      en: 'Winner, CTF in Data, Campus Data Week 2026',
    },
    org: 'Universitas Airlangga',
    period: { id: '2026', en: '2026' },
    detail: {
      id: 'Lomba capture the flag bertema data yang diselenggarakan Pusat Satu Data dan Kecerdasan Digital Universitas Airlangga.',
      en: 'A data-themed capture the flag competition run by the Data and Digital Intelligence Centre at Universitas Airlangga.',
    },
  },
  {
    title: {
      id: 'Juara 2 Infografis Ilmiah, Pekan Riset Ekonomi 2025',
      en: '2nd place, Scientific Infographic, Pekan Riset Ekonomi 2025',
    },
    org: 'BEM FEB Universitas Diponegoro',
    period: { id: 'Nov 2025', en: 'Nov 2025' },
    detail: {
      id: 'Lomba visualisasi data riset bertema "The Nexus of Knowledge and Action: Economic Research as a Driving Force for Sustainable Change".',
      en: 'A research data visualisation competition themed "The Nexus of Knowledge and Action: Economic Research as a Driving Force for Sustainable Change".',
    },
  },
  {
    title: {
      id: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
      en: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    },
    org: 'Microsoft, lewat program Elevate',
    period: { id: 'Jun 2025', en: 'Jun 2025' },
    detail: {
      id: 'Sertifikasi dasar kecerdasan buatan dan layanan AI di ekosistem Azure. Kredensial CDF405-53EDB7 dapat diverifikasi di Microsoft Learn.',
      en: 'Certification of foundational AI concepts and AI services in the Azure ecosystem. Credential CDF405-53EDB7 is verifiable on Microsoft Learn.',
    },
  },
];

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

/** The masthead's issue line: the month and year this build went to press. */
export const formatIssue = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', {
    month: 'long',
    year: 'numeric',
  });
