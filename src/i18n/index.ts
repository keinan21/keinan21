export const languages = ['id', 'en'] as const;
export type Lang = (typeof languages)[number];

/** Indonesian lives at `/`, English under `/en/`. */
export const defaultLang: Lang = 'id';

export const getLangFromUrl = (url: URL): Lang =>
  url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'id';

/** `/en/blog/` -> `/blog/`, `/en` -> `/` */
export const stripLang = (pathname: string): string => {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
};

export const localizePath = (path: string, lang: Lang): string => {
  if (lang === defaultLang) return path;
  if (path === '/') return '/en/';
  return `/en${path.startsWith('/') ? path : `/${path}`}`;
};

export const alternateLang = (lang: Lang): Lang => (lang === 'id' ? 'en' : 'id');

export const ui = {
  id: {
    langShort: 'ID',
    langSwitch: 'Baca halaman ini dalam bahasa Inggris',
    masthead: {
      colophon: 'Kolofon',
    },
    meta: {
      description:
        'Portofolio dan tulisan Muhammad Yusuf Sintara (Keinan), mahasiswa Teknik Komputer Universitas Diponegoro yang membangun perangkat lunak web dan alat AI terapan.',
    },
    nav: {
      menu: 'Menu',
      close: 'tutup',
      home: 'Home',
      work: 'karya',
      writing: 'Notes',
      contact: 'Kontak',
      homeSections: 'di beranda',
    },
    footer: {
      label: 'Mari berkolaborasi.',
      note: 'Terbuka untuk peluang magang maupun proyek lepas di bidang software engineering dan AI.',
    },
    home: {
      lede: 'Mahasiswa Teknik Komputer Universitas Diponegoro yang membangun sistem perangkat lunak dari arsitektur AI sampai antarmuka. Saya memadukan fondasi rekayasa sistem dengan rasa ingin tahu yang tinggi, membagi waktu antara kuliah, asisten praktikum, dan produk digital yang saya bangun dari desain sampai rilis. Fokus utama: software engineering, pengembangan AI, dan integrasi software dengan hardware.',
      fields: {
        role: 'Peran',
        location: 'Lokasi',
        email: 'Email',
      },
      work: 'Karya pilihan',
      writing: 'Notes',
      experience: 'Pengalaman',
      education: 'Pendidikan',
      toolkit: 'Tools',
      awards: 'Penghargaan',
      emptyWriting:
        'Belum ada yang terbit. Catatan soal apa yang saya bangun akan mendarat di sini lebih dulu.',
      allWriting: 'semua catatan',
      experienceNote:
        'Belum ada posisi berbayar, jadi ruang ini milik tugas kuliah dan proyek sampingan. Simulator RLC dimulai sebagai tugas pemrograman, dan studi aplikasi acara yang baru saya terbitkan lahir dari mata kuliah Interaksi Manusia dan Komputer.',
      portraitAlt:
        'Kolase monitor CRT beige, cetakan halftone, dan catatan tulisan tangan.',
    },
    blog: {
      metaTitle: 'Notes',
      eyebrow: 'tulisan',
      title: 'Notes',
      intro: 'Tempat saya menaruh yang sedang dipelajari: riset, kode, dan hal-hal yang belum selesai.',
      description:
        'Catatan riset, kode, dan proyek Muhammad Yusuf Sintara (Keinan), mahasiswa Teknik Komputer Universitas Diponegoro.',
      empty: 'Belum ada yang terbit.',
      back: '← semua notes',
      alsoIn: 'Juga tersedia dalam bahasa Inggris',
      readingTime: 'menit baca',
      gardenFoot:
        'Catatan di sini tidak pernah benar-benar selesai. Saya memperbarui tulisan ketika pemahaman saya berubah.',
    },
  },
  en: {
    langShort: 'EN',
    langSwitch: 'Read this page in Indonesian',
    masthead: {
      colophon: 'Colophon',
    },
    meta: {
      description:
        'Portfolio and writing of Muhammad Yusuf Sintara (Keinan), a computer engineering student at Universitas Diponegoro who builds web software and applied AI tools.',
    },
    nav: {
      menu: 'Menu',
      close: 'close',
      home: 'Home',
      work: 'work',
      writing: 'Notes',
      contact: 'Contact',
      homeSections: 'on the home page',
    },
    footer: {
      label: "Let's work together.",
      note: 'Open to internships and freelance projects in software engineering and AI.',
    },
    home: {
      lede: 'A Computer Engineering student at Universitas Diponegoro who builds software systems from the AI architecture through to the interface. I pair a systems engineering foundation with high curiosity, splitting my time between coursework, teaching assistantships, and digital products I take from design to release. Focus: software engineering, AI development, and software-hardware integration.',
      fields: {
        role: 'Role',
        location: 'Location',
        email: 'Email',
      },
      work: 'Selected work',
      writing: 'Notes',
      experience: 'Experience',
      education: 'Education',
      toolkit: 'Tools',
      awards: 'Awards',
      emptyWriting:
        'Nothing published yet. Notes on what I build will land here first.',
      allWriting: 'all notes',
      experienceNote:
        'No paid role yet, so this space belongs to coursework and side projects. The RLC simulator began as a programming assignment, and the event-app study I just published came out of an interaction design course.',
      portraitAlt:
        'Collage of a beige CRT monitor, halftone prints, and handwritten notes.',
    },
    blog: {
      metaTitle: 'Notes',
      eyebrow: 'writing',
      title: 'Notes',
      intro: 'Where I keep what I am learning: research, code, and things still unfinished.',
      description:
        'Notes on research, code, and projects by Muhammad Yusuf Sintara (Keinan), a Computer Engineering student at Universitas Diponegoro.',
      empty: 'Nothing published yet.',
      back: '← all notes',
      alsoIn: 'Also available in Indonesian',
      readingTime: 'min read',
      gardenFoot:
        'Nothing here is ever quite finished. I update a piece when my understanding changes.',
    },
  },
} as const;

export type Ui = (typeof ui)[Lang];
