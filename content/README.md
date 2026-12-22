# Folder `content/`

Semua konten yang bisa diedit ada di folder ini: **file JSON** untuk data dan **folder `images/`** untuk gambar. Komponen di `src/` hanya membaca dari sini, jadi kamu tidak perlu menyentuh kode React untuk mengganti isi portofolio.

```text
content/
├── profile.json          # Identitas, hero, about, path avatar & email
├── socials.json          # Daftar sosial media
├── tech-stack.json       # Daftar tech stack per kategori
├── projects.json         # Repo Publik & Live Site
└── images/
    ├── profile/
    │   └── avatar.jpg    # Foto profil (diambil dari avatar GitHub)
    └── projects/
        ├── go-commerce.svg
        ├── ngitung-app.svg
        ├── food-rescue-hub.svg
        └── moms-bakery.svg
```

> Jika JSON tidak valid (mis. koma berlebih atau tanda kutip hilang), Vite akan menampilkan pesan error saat `npm run dev` / `npm run build`. Perbaiki sintaks JSON-nya.

## 1. `profile.json`

| Field | Kegunaan |
| --- | --- |
| `name`, `logo` | Nama lengkap & teks singkat di navbar/footer |
| `role`, `availability`, `location` | Teks di hero, status pill, dan footer |
| `avatar` | Path gambar relatif terhadap folder `content/`, mis. `images/profile/avatar.jpg` |
| `avatarAlt` | Teks alternatif foto |
| `email` | Alamat email untuk tombol kontak & salin email |
| `hero` | Salam, headline, deskripsi, dua tombol CTA |
| `about` | Judul, paragraf, kutipan, prinsip, dan 4 fakta singkat |

## 2. `socials.json`

Array berisi objek:

```json
{
  "label": "GitHub",
  "handle": "@HHHAAAANNNNN",
  "url": "https://github.com/HHHAAAANNNNN",
  "icon": "github"
}
```

Key `icon` yang tersedia: `github`, `linkedin`, `instagram`, `x`. Untuk platform lain, tambahkan ikonnya di `socialIconMap` pada `src/components/Icon.jsx`. Jumlah kartu sosial menyesuaikan otomatis.

## 3. `tech-stack.json`

Array berisi grup:

```json
{
  "id": "frontend",
  "title": "Frontend & Mobile",
  "description": "...",
  "icon": "layout",
  "tint": "#FF6B3D",
  "items": [
    { "name": "Flutter", "icon": "flutter", "note": "Mobile UI", "color": "#02569B" }
  ]
}
```

- `icon` grup: `layout`, `server`, atau `wrench`.
- `icon` item harus cocok dengan key di `techIconMap` pada `src/components/Icon.jsx` (lihat daftar di file tersebut). Jika tidak ditemukan, ikon globe dipakai sebagai fallback.
- Jumlah item per grup sebaiknya genap agar rapi di layout 2 kolom.

## 4. `projects.json`

Berisi dua array:

- **`repoProjects`** — kartu Repo Publik (mengarah ke GitHub). Field: `id`, `name`, `description`, `url`, `language`, `languageColor`, `stars`, `forks`, `topics[]`.
- **`liveProjects`** — kartu Live Site. Field: `id`, `title`, `description`, `url`, `image`, `imageAlt`, `tags[]`, `year`.

`image` diisi path relatif terhadap folder `content/`, contoh `images/projects/go-commerce.svg`. Format gambar yang didukung: `.svg`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.gif`.

### Menambah project baru

1. Salin salah satu objek di array yang sesuai (pastikan `id` unik).
2. Untuk live site, taruh gambar di `content/images/projects/` lalu tulis path-nya di field `image`.
3. Simpan. Jumlah kartu dan angka di tab otomatis mengikuti isi JSON.

### Mengganti foto profil

1. Ganti file di `content/images/profile/` (nama file bebas).
2. Perbarui field `avatar` di `profile.json` agar menunjuk ke file baru.
