// Sumber data utama untuk identitas, hero, about, dan sosial media.
// Ubah nilai di file ini tanpa perlu menyentuh komponen UI.

export const profile = {
  name: "Hann",
  logo: "hann",
  role: "Full-Stack Developer & UI Engineer",
  availability: "Terbuka untuk proyek & kolaborasi",
  location: "Indonesia · GMT+7",

  // Ganti dengan foto aslimu, lalu sesuaikan path-nya di sini.
  avatar: "/images/profile/avatar.svg",
  avatarAlt: "Ilustrasi avatar Hann",

  email: "hello@hann.dev",

  hero: {
    greeting: "Hai, saya",
    headline: "Membangun web yang",
    accent: "terasa hidup",
    headlineTail: "& berguna.",
    description:
      "Saya menggabungkan logika backend yang rapi dengan antarmuka yang ekspresif. Hasilnya: produk digital yang cepat, aksesibel, dan menyenangkan dipakai.",
    primaryCta: { label: "Lihat project", href: "#projects" },
    secondaryCta: { label: "Ngobrol yuk", href: "#socials" },
  },

  about: {
    title: "Developer yang peduli pada",
    accent: "detail & dampak.",
    lead: "Saya percaya produk digital yang baik lahir dari pemahaman masalah — bukan sekadar menumpuk fitur.",
    paragraphs: [
      "Halo! Saya Hann, developer yang menikmati seluruh alur pembuatan produk: dari merapikan ide di papan tulis, merancang antarmuka, menulis kode, sampai memastikan semuanya berjalan mulus di berbagai perangkat.",
      "Saya paling nyaman bekerja di persimpangan desain dan engineering. Bagi saya, animasi yang halus, struktur kode yang jelas, dan loading di bawah satu detik bukan hal terpisah — semuanya bagian dari satu pengalaman yang sama.",
    ],
    quote:
      "Kode yang baik bukan hanya yang berjalan, tetapi yang mudah dipahami, dirawat, dan dikembangkan orang lain.",
    principles: [
      "Tulis kode untuk dibaca manusia terlebih dahulu.",
      "Aksesibilitas adalah kebutuhan, bukan tambahan.",
      "Performa adalah fitur, bukan pekerjaan belakangan.",
    ],
    facts: [
      { label: "Lokasi", value: "Indonesia · GMT+7" },
      { label: "Fokus", value: "Frontend & Full-Stack" },
      { label: "Bahasa", value: "Indonesia, English" },
      { label: "Status", value: "Terbuka untuk kolaborasi" },
    ],
  },

  socials: [
    {
      label: "GitHub",
      handle: "@hann",
      url: "https://github.com/hann",
      icon: "github",
    },
    {
      label: "LinkedIn",
      handle: "in/hann",
      url: "https://www.linkedin.com/in/hann",
      icon: "linkedin",
    },
    {
      label: "Instagram",
      handle: "@hann.dev",
      url: "https://instagram.com/hann.dev",
      icon: "instagram",
    },
    {
      label: "X",
      handle: "@hannbuilds",
      url: "https://x.com/hannbuilds",
      icon: "x",
    },
  ],
};
