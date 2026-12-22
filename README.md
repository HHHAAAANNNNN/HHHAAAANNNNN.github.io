# Farhan Nugraha — Personal Portfolio

Portofolio pribadi bergaya editorial yang dibangun dengan **React 19 + Vite 8**. Konten diambil dari profil GitHub [@HHHAAAANNNNN](https://github.com/HHHAAAANNNNN) dan seluruh datanya dikelola lewat file JSON + gambar di dalam folder [`content/`](content/README.md) — tanpa perlu menyentuh komponen UI.

## Struktur folder

```text
.
├── content/                         # Semua konten yang bisa diedit (JSON + gambar)
│   ├── README.md                    # Panduan skema & cara menambah data
│   ├── profile.json                 # Identitas, hero, about
│   ├── socials.json                 # Daftar sosial media
│   ├── tech-stack.json              # Daftar tech stack per kategori
│   ├── projects.json                # Repo Publik & Live Site
│   ├── experience.json              # Linimasa pengalaman (terlama -> terbaru)
│   └── images/
│       ├── profile/
│       │   └── avatar.jpg           # Foto profil dari GitHub
│       ├── projects/
│       │   ├── go-commerce.svg
│       │   ├── ngitung-app.svg
│       │   ├── food-rescue-hub.svg
│       │   └── moms-bakery.svg
│       └── experience/              # Logo & gambar dokumentasi pengalaman dari LinkedIn
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── components/                  # Komponen UI yang bisa dipakai ulang
│   │   ├── CustomCursor.jsx         # Kursor kustom bertema (bisa di-toggle)
│   │   ├── Footer.jsx
│   │   ├── Icon.jsx                 # Mapping ikon tech & sosial
│   │   ├── Navbar.jsx               # Navbar sticky + menu mobile + scroll-spy
│   │   ├── ProjectCard.jsx          # Kartu untuk Repo Publik & Live Site
│   │   ├── Reveal.jsx               # Animasi muncul saat scroll
│   │   ├── SectionHeading.jsx
│   │   └── TechTicker.jsx           # Marquee tech stack
│   ├── sections/                    # Bagian halaman utama
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx           # Timeline pengalaman (terbaru di atas)
│   │   ├── TechStack.jsx
│   │   ├── Projects.jsx             # Tab Repo Publik & Live Site
│   │   └── Socials.jsx
│   ├── data/                        # Jembatan tipis dari JSON ke komponen
│   │   ├── assets.js                # Resolver gambar dari content/images
│   │   ├── profile.js
│   │   ├── experience.js
│   │   ├── techStack.js
│   │   └── projects.js
│   ├── styles/
│   │   ├── global.css               # Token warna, font, reset, animasi dasar
│   │   ├── components.css           # Navbar, tombol, heading, kartu, footer
│   │   └── sections.css             # Style tiap section + responsive
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Menjalankan

Butuh Node.js **20.19+** (disarankan 22/24+).

```bash
npm install
npm run dev       # jalankan server development
npm run build     # build produksi ke folder dist/
npm run preview   # preview hasil build
```

## Mengedit konten

Semua perubahan konten dilakukan di folder `content/`:

| Ingin mengubah | Edit file |
| --- | --- |
| Nama, role, lokasi, email, headline hero, deskripsi About, fakta | `content/profile.json` |
| Foto profil | Ganti file di `content/images/profile/`, lalu sesuaikan `avatar` di `content/profile.json` |
| Pengalaman / timeline karier | `content/experience.json` |
| Sosial media | `content/socials.json` |
| Tech stack per kategori | `content/tech-stack.json` |
| Project Repo Publik | array `repoProjects` di `content/projects.json` |
| Project Live Site & thumbnail | array `liveProjects` di `content/projects.json` + gambar di `content/images/projects/` |

Detail skema tiap JSON, daftar key ikon, dan langkah menambah project ada di [`content/README.md`](content/README.md).

`src/data/*.js` hanyalah jembatan yang mengimpor JSON dan mengubah path gambar menjadi URL aset Vite. Kamu tidak perlu mengubahnya kecuali ingin menambah key ikon baru di `src/components/Icon.jsx`.

### Menambah ikon tech stack baru

1. Cari nama ikon di [react-icons](https://react-icons.github.io/react-icons/icons/si/) (Simple Icons).
2. Import ikonnya di `src/components/Icon.jsx`, lalu daftarkan key-nya di `techIconMap`.
3. Pakai key tersebut pada field `icon` di `content/tech-stack.json`.

## Data profil

Data diambil dari profil GitHub publik [@HHHAAAANNNNN](https://github.com/HHHAAAANNNNN) pada Desember 2026:

- **Nama:** Farhan Nugraha — mahasiswa tingkat akhir Software Engineering, Telkom University Surabaya.
- **Email:** `farhannugrahasp@gmail.com`
- **Repo publik:** 9 repo ditampilkan di tab Repo Publik (repo profil kosong dan repo `KonstruksiPL` yang masih kosong tidak ditampilkan).
- **Live Site:** Go-Commerce, NGITUNG, Food Rescue Hub, dan Mom's Bakery.
- **Pengalaman:** diambil dari bagian Experience profil LinkedIn Farhan (LG Sinar Mas, PT. Pelabuhan Indonesia, Kominfo, Telkom University, dan Telkom University Surabaya) — 8 posisi.
- **Sosial media:** hanya GitHub yang tercantum di profil; tambahkan LinkedIn/Instagram/X di `content/socials.json` begitu akunnya dibuat.
- **Statistik repo** (`stars`/`forks`) diisi manual di `content/projects.json`; perbarui bila angkanya berubah.

## Catatan desain & teknis

- **Satu sumber data:** semua teks utama dan gambar berasal dari `content/`.
- **Timeline pengalaman:** garis vertikal dengan titik di tiap entri; data di `content/experience.json` ditulis dari yang terlama ke terbaru, lalu ditampilkan terbalik sehingga yang terbaru berada di paling atas. Kartu dibuat ringkas (ringkasan 2 baris) dengan tombol **Baca selengkapnya** yang membuka poin pencapaian, gambar dokumentasi (bisa diklik ke tautan aslinya), dan tag skill ke arah bawah dengan animasi tinggi + stagger per item. Logo dan gambar dokumentasi diunduh dari LinkedIn ke `content/images/experience/` agar tidak bergantung pada URL yang kedaluwarsa.
- **Transisi antar section:** section gelap dan terang disusun sebagai "lembaran" bertumpuk dengan sudut atas membulat (`border-radius` + margin negatif), ticker horizontal simetris, glow lime/orange lembut, progress bar scroll di navbar, dan reveal dengan fade-blur saat masuk viewport. Section Tentang dan Pengalaman dirapatkan agar alurnya menyatu.
- **Smooth scroll:** memakai [Lenis](https://lenis.darkroom.engineering/) (`SmoothScroll.jsx`) untuk scroll roda mouse berinertia + animasi anchor link; otomatis menghormati `prefers-reduced-motion`, tetap memakai scroll sentuh native di mobile, dan berhenti sementara saat menu mobile terbuka.
- **Scrollbar kustom:** scrollbar bawaan disembunyikan lintas browser (`scrollbar-width: none`, `-ms-overflow-style: none`, `::-webkit-scrollbar`), diganti `CustomScrollbar.jsx`: track tipis + thumb lime yang melebar saat hover/drag, bisa diklik untuk lompat dan di-drag, serta tersinkron dengan Lenis dan perubahan tinggi konten (`ResizeObserver`).
- **Grid tech stack:** semua kartu kategori memakai tinggi seragam; daftar item mengisi ruang tersisa dengan baris yang dibagi rata (`grid-auto-rows: minmax(52px, 1fr)`) sehingga kartu Tools & Design tetap rapi meski itemnya lebih sedikit.
- **Projects dibagi 2:** tab `Repo Publik` dan `Live Site` di `src/sections/Projects.jsx`, dengan dukungan navigasi keyboard (`←`, `→`, `Home`, `End`).
- **Gambar:** file di `content/images/` diproses Vite (nama file ber-hash + URL benar saat build), sehingga tidak bergantung pada path absolut `/images/...`.
- **Aksesibilitas:** skip link, landmark semantik, `aria-*` pada tab dan tombol salin email, fokus keyboard yang terlihat, serta dukungan `prefers-reduced-motion`.
- **Kursor kustom:** titik lime + cincin tinta yang bereaksi saat hover elemen interaktif, klik, dan di atas permukaan gelap; bisa diaktifkan/dimatikan lewat tombol kursor di navbar (preferensi disimpan di `localStorage`). Otomatis nonaktif di layar sentuh dan saat reduced motion; saat aktif kursor bawaan disembunyikan.
- **Font:** Bricolage Grotesque, Manrope, Instrument Serif, dan JetBrains Mono dimuat dari Google Fonts di `index.html`. Saat offline, browser memakai fallback system font.
- **Animasi:** reveal saat scroll memakai `IntersectionObserver` (fade + blur); marquee ticker berhenti otomatis bila pengguna memilih reduced motion; setiap interaksi tombol/tab/kartu/read-more punya transisi dan feedback tekan.

## Deploy

Hasil `npm run build` ada di folder `dist/` dan bisa diunggah ke Vercel, Netlify, Cloudflare Pages, atau GitHub Pages. Untuk GitHub Pages di subpath (mis. `username.github.io/nama-repo/`), atur `base` di `vite.config.js`; aset gambar dari `content/images` sudah mengikuti `base` otomatis, tetapi path favicon di `index.html` (`/favicon.ico`, `/favicon.svg`) perlu disesuaikan.
