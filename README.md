# Hann — Personal Portfolio

Portofolio pribadi bergaya editorial yang dibangun dengan **React 19 + Vite 8**. Seluruh konten diambil dari folder `src/data`, jadi kamu bisa mengganti nama, deskripsi, tech stack, project, dan sosial media tanpa menyentuh komponen UI.

> **Catatan:** nama, email, URL, angka statistik repo, dan akun sosial media di repo ini masih berupa **contoh/placeholder**. Ganti dengan data aslimu sebelum dipublikasikan.

## Struktur folder

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── profile/                 # Foto profil / avatar
│   │   │   └── avatar.svg           # Placeholder ilustrasi (ganti dengan foto aslimu)
│   │   └── projects/                # Thumbnail / screenshot project
│   │       ├── finara.svg
│   │       ├── kopi-nusantara.svg
│   │       └── ruang-baca.svg
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── components/                  # Komponen UI yang bisa dipakai ulang
│   │   ├── Footer.jsx
│   │   ├── Icon.jsx                 # Mapping ikon tech & sosial dari data
│   │   ├── Navbar.jsx               # Navbar sticky + menu mobile + scroll-spy
│   │   ├── ProjectCard.jsx          # Kartu untuk Repo Publik & Live Site
│   │   ├── Reveal.jsx               # Animasi muncul saat scroll
│   │   ├── SectionHeading.jsx
│   │   └── TechTicker.jsx           # Marquee tech stack
│   ├── sections/                    # Bagian halaman utama
│   │   ├── Hero.jsx                 # Nama & headline
│   │   ├── About.jsx                # Deskripsi tentang kamu
│   │   ├── TechStack.jsx            # List tech stack
│   │   ├── Projects.jsx             # Repo Publik & Live Site (tab)
│   │   └── Socials.jsx              # Sosial media & kontak
│   ├── data/                        # Sumber data (mudah diedit)
│   │   ├── profile.js               # Nama, deskripsi, link sosmed
│   │   ├── techStack.js             # Daftar tech stack
│   │   └── projects.js              # Array data repo publik & live site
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

| Ingin mengubah | Edit file |
| --- | --- |
| Nama, role, headline hero, deskripsi About, email, link sosial media | `src/data/profile.js` |
| Foto profil | Ganti `public/images/profile/avatar.svg`, lalu sesuaikan `avatar` (dan `avatarAlt`) di `src/data/profile.js` |
| Tech stack per kategori | `src/data/techStack.js` |
| Project Repo Publik | array `repoProjects` di `src/data/projects.js` |
| Project Live Site | array `liveProjects` di `src/data/projects.js` |
| Thumbnail live site | taruh file di `public/images/projects/`, lalu perbarui `image` di `src/data/projects.js` |

### Menambah tech stack baru

1. Cari nama ikon di [react-icons](https://react-icons.github.io/react-icons/icons/si/) (Simple Icons) atau `react-icons/fa6`.
2. Import ikonnya di `src/components/Icon.jsx`, lalu daftarkan key-nya di `techIconMap`.
3. Tambahkan item `{ name, icon, note, color }` di `src/data/techStack.js` dengan `icon` yang sama dengan key tadi.

Jika key ikon tidak ditemukan, komponen otomatis memakai ikon globe sebagai fallback.

### Menambah sosial media baru

Daftarkan item di `profile.socials` dengan format:

```js
{ label: "Dribbble", handle: "@hann", url: "https://dribbble.com/hann", icon: "dribbble" }
```

Key ikon yang tersedia saat ini: `github`, `linkedin`, `instagram`, `x`. Untuk platform lain, tambahkan ikonnya di `src/components/Icon.jsx` (`socialIconMap`).

## Catatan desain & teknis

- **Satu sumber data:** seluruh teks utama diambil dari `src/data/*.js`, termasuk daftar item ticker di bawah hero dan jumlah project pada tab.
- **Projects dibagi 2:** tab `Repo Publik` dan `Live Site` di `src/sections/Projects.jsx`, dengan dukungan navigasi keyboard (`←`, `→`, `Home`, `End`).
- **Aksesibilitas:** skip link, landmark semantik, `aria-*` pada tab dan tombol salin email, fokus keyboard yang terlihat, serta dukungan `prefers-reduced-motion`.
- **Responsif:** layout diuji untuk rentang desktop hingga 320px melalui aturan CSS (hero, about, tech stack, grid project, dan kontak).
- **Font:** Bricolage Grotesque, Manrope, Instrument Serif, dan JetBrains Mono dimuat dari Google Fonts di `index.html`. Saat offline, browser akan memakai fallback system font.
- **Animasi:** reveal saat scroll memakai `IntersectionObserver`; marquee ticker berhenti otomatis bila pengguna memilih reduced motion.

## Deploy

Hasil `npm run build` ada di folder `dist/` dan bisa diunggah ke Vercel, Netlify, Cloudflare Pages, atau GitHub Pages. Untuk GitHub Pages di subpath (mis. `username.github.io/nama-repo/`), atur `base` di `vite.config.js` dan sesuaikan path aset publik (`/images/...`, `/favicon.ico`) agar memakai base tersebut.
