// Data project yang dibagi menjadi dua kategori:
// 1. repoProjects  -> Repo Publik (biasanya mengarah ke GitHub)
// 2. liveProjects  -> Live Site (aplikasi / situs yang bisa langsung dicoba)
//
// Semua URL dan angka di bawah ini adalah contoh. Ganti dengan data aslimu.

export const repoProjects = [
  {
    id: "personal-porto",
    name: "hann-personal-porto",
    description:
      "Portofolio pribadi dengan React + Vite. Fokus pada tipografi editorial, animasi halus, dan struktur data yang mudah dirawat.",
    url: "https://github.com/hann/hann-personal-porto",
    language: "JavaScript",
    languageColor: "#F1E05A",
    stars: 42,
    forks: 7,
    topics: ["react", "vite", "portfolio"],
  },
  {
    id: "ui-component-lab",
    name: "ui-component-lab",
    description:
      "Eksperimen komponen UI aksesibel — dari command menu hingga data table — lengkap dengan dokumentasi dan preview interaktif.",
    url: "https://github.com/hann/ui-component-lab",
    language: "TypeScript",
    languageColor: "#3178C6",
    stars: 86,
    forks: 12,
    topics: ["react", "typescript", "design-system"],
  },
  {
    id: "api-starter-kit",
    name: "api-starter-kit",
    description:
      "Boilerplate REST API modular dengan autentikasi JWT, validasi skema, migrasi database, dan pengujian otomatis.",
    url: "https://github.com/hann/api-starter-kit",
    language: "TypeScript",
    languageColor: "#3178C6",
    stars: 54,
    forks: 9,
    topics: ["nodejs", "express", "prisma", "postgresql"],
  },
  {
    id: "dev-notes",
    name: "dev-notes",
    description:
      "Catatan belajar dan catatan teknis seputar frontend, arsitektur, dan proses desain yang saya tulis sambil membangun.",
    url: "https://github.com/hann/dev-notes",
    language: "MDX",
    languageColor: "#FCB32C",
    stars: 31,
    forks: 4,
    topics: ["notes", "mdx", "learning"],
  },
  {
    id: "taskflow-cli",
    name: "taskflow-cli",
    description:
      "Aplikasi manajemen tugas berbasis terminal dengan penyimpanan lokal, proyek, dan tampilan agenda harian.",
    url: "https://github.com/hann/taskflow-cli",
    language: "Go",
    languageColor: "#00ADD8",
    stars: 27,
    forks: 2,
    topics: ["cli", "go", "productivity"],
  },
  {
    id: "pixel-weather",
    name: "pixel-weather",
    description:
      "Dashboard cuaca minimalis dengan pencarian kota, prakiraan tujuh hari, dan mode gelap yang nyaman dibaca.",
    url: "https://github.com/hann/pixel-weather",
    language: "JavaScript",
    languageColor: "#F1E05A",
    stars: 19,
    forks: 3,
    topics: ["weather-api", "javascript", "dashboard"],
  },
];

export const liveProjects = [
  {
    id: "kopi-nusantara",
    title: "Kopi Nusantara",
    description:
      "Microsite untuk kedai kopi lokal: cerita biji, menu musiman, dan pemesanan langsung via WhatsApp.",
    url: "https://example.com/kopi-nusantara",
    image: "/images/projects/kopi-nusantara.svg",
    imageAlt: "Pratinjau landing page Kopi Nusantara",
    tags: ["React", "Vite", "Framer Motion"],
    year: "2026",
  },
  {
    id: "ruang-baca",
    title: "Ruang Baca",
    description:
      "Katalog perpustakaan digital dengan pencarian instan, rak personal, dan rekomendasi bacaan mingguan.",
    url: "https://example.com/ruang-baca",
    image: "/images/projects/ruang-baca.svg",
    imageAlt: "Pratinjau antarmuka Ruang Baca",
    tags: ["Next.js", "TypeScript", "Supabase"],
    year: "2025",
  },
  {
    id: "finara",
    title: "Finara",
    description:
      "Dashboard keuangan pribadi untuk memantau arus kas, anggaran bulanan, dan target tabungan dalam satu layar.",
    url: "https://example.com/finara",
    image: "/images/projects/finara.svg",
    imageAlt: "Pratinjau dashboard keuangan Finara",
    tags: ["React", "Tailwind CSS", "Charts"],
    year: "2025",
  },
];
