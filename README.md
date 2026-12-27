# Porto - Farhan Nugraha

Dark editorial personal portfolio built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion, iconoir-react, and self-hosted Clash Display.

Konten dikelola lewat **Gitara CMS** tanpa mengubah struktur JSON lama. Website tetap statically exported ke GitHub Pages dan dapat dibuka tanpa Studio.

## Arsitektur & versi framework

- **Next.js** `16.5.3` (App Router, `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`, `basePath` dari `NEXT_PUBLIC_BASE_PATH`).
- **Gitara CMS core**: file upstream disalin apa adanya dari [`gitaracms/gitaracms.github.io`](https://github.com/gitaracms/gitaracms.github.io) branch `main`, diverifikasi ulang terhadap commit **`20364a8148279310a85402620636cdbd2f21791b`** (27 Desember 2026). `core/git-cms.js` dan `preview.js` identik byte-per-byte dengan upstream; tidak ada dependency npm Gitara. Modul Studio terbaru (`gitara-forms.js`, `gitara-pages.js`, `studio-fields.js`, `studio-tools.js`, `studio-session.js`, `core/starters.js`) dibaca sebagai referensi kontrak schema; situs statis ini tidak memuatnya karena tidak memakai widget HTML atau formulir Gitara.
  - `core/git-cms.js` - `GitCMS` dengan alias `export { GitCMS as Gitara }`, mendukung public reader tanpa PAT.
  - `preview.js` - official visual-editing bridge; hanya menerima pesan dari origin `https://gitaracms.github.io` dan hanya untuk iframe.
  - `core/markdown.js` - bundel Markdown dari referensi Gitara (marked `15.0.12` + DOMPurify `3.5.2`), dipakai lewat wrapper aman `src/lib/markdown.ts`. Rich Text memakai sanitizer allowlist deterministik di `src/lib/richtext.ts` agar aman di Node (static export) dan browser.
  - Skema memakai `richtext` hanya untuk field paragraf panjang; `markdown` tetap dipakai untuk field narasi yang sudah kompatibel dengan mode Visual editor terbaru.
- **PDF.js** `4.10.38` (legacy build) di-vendor di `public/vendor/pdfjs/` untuk merender preview CV dari satu file PDF. Tidak ada dependency Gitara dari npm.
- **Konten**: JSON di `src/content/data/` di-import saat build melalui modul bertipe di `src/content/*.ts`. `data/schema.json` adalah kontrak field untuk Gitara Studio.
- **Deploy**: `.github/workflows/deploy.yml` membangun `./out` dan deploy ke GitHub Pages setiap push ke `main`.

## Routes

| Route | Deskripsi |
|---|---|
| `/` | Long-scroll portfolio: hero, approach carousel, clients marquee, selected work, about, services, quote gallery, experience, image marquee, tools, CTA |
| `/work` | Index seluruh case studies |
| `/work/[slug]` | Halaman case study statis (6 proyek) dengan blok prose/image/demo, meta proyek, next-work, CTA |
| `/contact` | Contact intro, form email-draft, info kontak |
| `404` | Halaman not-found statis |

## Getting started

Requires Node.js `>=20.19`.

```bash
npm install
npm run dev        # http://localhost:3000
```

Opsional: copy `.env.example` ke `.env.local` lalu set:

```bash
# Hanya untuk GitHub Pages project site, mis. /nama-repo
NEXT_PUBLIC_BASE_PATH=

# Origin absolut untuk URL Open Graph / metadata
NEXT_PUBLIC_SITE_URL=
```

Form kontak tidak memerlukan backend atau API key: submit membuka aplikasi email pengunjung dengan draft yang sudah terisi (atau membuka compose Gmail), lalu menampilkan konfirmasi dan tautan `mailto:`.

## Scripts

```bash
npm run dev          # start dev server
npm run build        # static build ke ./out
npm run start        # serve ./out dengan `npx serve out`
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm run test         # unit test Node (mock GitCMS, Markdown, schema)
npm run format       # Prettier
```

## Konten & schema

Semua konten editable ada di `src/content/data/` dan dibaca lewat modul di `src/content/`. Total ada **10 collection** dan **85 field** (100 termasuk sub-field repeater) di `data/schema.json`.

| Collection | Tipe | File | Jumlah field | Field yang dikelola | Preview visual |
|---|---|---|---:|---|---|
| `site` - Profil & Kontak | single | `src/content/data/site.json` | 14 | `name`, `shortName`, `productName`, `role`, `tagline`, `location`, `availability`, `email`, `resumeUrl` (file PDF), `resumeFilename`, `timeZone`, `siteUrl`, `githubUrl`, `whatsappUrl` | Ya |
| `about` - About / Who Am I | single | `src/content/data/about.json` | 3 | `statement` (Markdown), `image` (image), `imageAlt` | Tidak |
| `approach` - Approach / Cara Kerja | single | `src/content/data/approach.json` | 2 | `label`, `intro` (Markdown) | Ya |
| `works` - Portfolio / Case Studies | list | `src/content/data/works.json` | 14 | `slug`, `title`, `category`, `date`, `year`, `client`, `duration`, `summary` (Rich Text), `cover`, `coverAlt`, `gallery` (gallery), `tags` (tags), `livePreview`, `livePreviewLabel` | Tidak |
| `experience` - Pengalaman | list | `src/content/data/experience.json` | 6 | `role`, `company`, `period`, `start`, `end`, `description` (Markdown) | Tidak |
| `services` - Layanan | list | `src/content/data/services.json` | 2 | `title`, `description` (Rich Text) | Tidak |
| `clients` - Clients & Collaborators | list | `src/content/data/clients.json` | 2 | `name`, `sector` | Tidak |
| `tools` - Tools & Keahlian | list | `src/content/data/tools.json` | 4 | `name`, `category`, `proficiency` (number), `description` (Rich Text) | Tidak |
| `testimonials` - Testimonials | list | `src/content/data/testimonials.json` | 9 | `name`, `role`, `company`, `avatar`, `testimonial` (Rich Text), `rating`, `projectSlug` (relation), `featured`, `enabled` | Tidak |
| `certificates` - Certificates | list | `src/content/data/certificates.json` | 9 | `title`, `issuer`, `issueDate`, `expiryDate`, `credentialUrl`, `image`, `pdf`, `featured`, `enabled` | Tidak |

`site` juga memakai repeater `resumes` (CV alternatif), `socials` (media sosial), `availabilityStatus` (select), dan `resumeLabel`; `works` memakai repeater `metrics`, `timeline`, serta field `beforeImage`/`afterImage` (dengan `when`), `challenge`/`solution`/`impact`/`lessonsLearned` (Rich Text), `responsibilities`/`technologies` (tags), `repoUrl` dan `githubStats` (boolean).

Field schema hanya memakai tipe yang didukung Gitara: `text`, `textarea`, `image`, `gallery`, `file`, `tags`, `number`, `markdown`, `richtext`, `select`, `boolean`, `date`, `rating`, `repeater` (termasuk repeater bersarang), dan `relation`. Field URL ditulis sebagai `text` agar tetap dalam daftar tipe yang didukung. Field pendek (judul, nama, kategori, tanggal, URL, angka) tidak diubah menjadi `richtext`.

### Schema features (opsional)

`data/schema.json` punya blok `features`. Nilai `false` menyembunyikan kontrol terkait di Gitara Studio **dan** bagian terkait di frontend; data di JSON tetap utuh sehingga bisa diaktifkan kembali tanpa kehilangan konten. Kunci bisa berupa ID koleksi, nama field, atau jalur `koleksi.field`:

| Feature | Mengatur |
|---|---|
| `site.socials` | repeater media sosial dan daftar sosial di halaman contact |
| `site.resumes` | pemilih CV alternatif dan file PDF tambahan |
| `site.availabilityStatus` | field status ketersediaan |
| `works.metrics`, `works.timeline`, `works.beforeAfter`, `works.caseStudy`, `works.github` | blok opsional di halaman case study |
| `works.related` | urutan rekomendasi di **More Works** (kategori + tag). `false` mengembalikan urutan daftar biasa |
| `testimonials`, `certificates` | koleksi baru dan section **Recognition** di beranda |

Frontend membaca blok ini lewat `src/content/features.ts`, memakai aturan yang sama dengan Studio (nilai `false` pada induk ikut menyembunyikan turunannya).

### Field Rich Text

Field berikut bertipe `richtext` di `data/schema.json` dan menyimpan HTML dari editor Visual Gitara (mode **Visual** dan **Sumber** di Studio):

- `works.summary` - ringkasan proyek di header case study
- `works.challenge`, `works.solution`, `works.impact`, `works.lessonsLearned` - narasi case study opsional
- `works.timeline[].description` - deskripsi tahap timeline
- `services[].description` - deskripsi tiap layanan
- `tools[].description` - deskripsi tiap tool
- `testimonials[].testimonial` - kutipan testimoni

Nilai lama berupa teks polos tetap didukung: renderer membungkusnya menjadi paragraf dan mengubah baris baru menjadi `<br>` tanpa perubahan visual. Field Markdown (`about.statement`, `approach.intro`, `experience[].description`) dipertahankan sebagai `markdown` karena sudah berfungsi di mode Visual editor terbaru.

### Data yang sengaja dipertahankan di luar schema

Properti JSON lama yang bertipe nested/array objek tidak dipaksakan ke schema agar kontrak tetap valid dan tidak menghilangkan data. Gitara Studio tidak menghapus key yang tidak tercantum di schema saat menyimpan:

- `site.json`: `resumePages` (legacy preview images; fallback saja). `socials` sekarang dikelola lewat repeater di schema dengan bentuk JSON yang sama.
- `about.json`: `kicker`, `title`, `paragraphs`, `facts`
- `approach.json`: `title`, `phases`
- `works.json`: `body`, `coverVideo`, `links`, `featured`
- `experience.json`: `id`, `current`
- `services.json`: `id`, `index`
- `tools.json`: `id`
- `src/content/data/story.json` (quote, gallery, imageMarquee) tidak masuk schema; edit langsung di JSON.

Semua properti tetap dibaca oleh frontend dan dipertahankan saat penyimpanan lewat Studio.

`testimonials.json` dan `certificates.json` dikirim sebagai array kosong. Section **Recognition** dan blok testimoni di halaman proyek tidak dirender selama datanya kosong, jadi tampilan beranda dan case study tetap sama.

### Normalisasi & empty state

JSON dinormalisasi di `src/content/normalize.ts` sebelum mencapai komponen:

- Baris list kosong dilewati; field kosong tidak merusak render.
- `tags`/`gallery` menerima array atau string dipisah baris baru; `proficiency` di-clamp `0-100`.
- `cover` kosong menampilkan placeholder; `coverVideo`, blok `body`, dan `links` invalid dibuang.
- `resumeUrl` kosong menyembunyikan preview/download dan menampilkan **Request Resume**; `resumePages` tetap disimpan sebagai fallback.
- `resumes` diabaikan jika path bukan PDF atau sama dengan CV utama; CV tanpa `label` memakai `CV <nomor>`.
- `about.image` kosong menampilkan placeholder portrait.
- `site.email`/`whatsappUrl`/`socials` kosong menyembunyikan baris terkait; `timeZone` invalid fallback ke `Asia/Jakarta`.
- `availabilityStatus` hanya dipakai saat `availability` kosong; label bebas tetap diutamakan.
- `metrics`, `beforeAfter` (butuh dua gambar), `timeline`, `caseStudy`, `testimonials[].enabled`, `certificates[].enabled` kosong = blok tidak dirender.
- `githubStats` hanya aktif jika `repoUrl` terisi dan URL-nya bisa dibaca sebagai `github.com/<owner>/<repo>`.

## Markdown

Field Markdown yang dikelola dari schema:

- `about.statement` - pernyataan utama di section About
- `approach.intro` - deskripsi pembuka Approach
- `experience[].description` - deskripsi tiap pengalaman

Narasi lama lain juga dirender lewat renderer yang sama: `about.paragraphs` dan blok `prose` pada `works[].body`.

Renderer `src/lib/markdown.ts`:

- Memakai `marked` dari `core/markdown.js` dengan renderer kustom yang meng-escape raw HTML.
- Hanya mengizinkan tag aman (`p`, `br`, `strong`, `em`, `del`, `code`, `pre`, `a`, `ul`, `ol`, `li`, `blockquote`, heading, tabel).
- Link hanya diizinkan untuk `https?:`, `mailto:`, `tel:`, path same-origin (`/`, `#`, `./`, `../`), dengan `rel="noopener noreferrer"`. Skema berbahaya (`javascript:`, `data:`, `vbscript:`) dan protocol-relative `//` dibuang.
- Gambar remote tidak dirender; hanya alt text yang di-escape.
- Hasil akhir kembali melewati allowlist pass (defense in depth).
- Styling `.md-content` di `app/globals.css` mengikuti tipografi dan spacing yang sudah ada tanpa mengubah layout.

Tetap bisa menulis Markdown biasa: `**bold**`, `_italic_`, `` `code` ``, list, blockquote, dan link.

## Rich Text

Renderer `src/lib/richtext.ts` mengubah field `richtext` menjadi HTML aman untuk static export Next.js:

- **Sanitasi sebelum render**: tokenizer + allowlist tag (`p`, `br`, `hr`, `strong`, `em`, `del`, `code`, `pre`, `a`, `ul`, `ol`, `li`, `blockquote`, `h1`-`h6`) dan hanya atribut `href`/`title` pada link.
- **Tag berbahaya dibuang bersama isinya** (`script`, `style`, `iframe`, `object`, `svg`, `form`, `img`, event handler, komentar HTML). Tag tak dikenal dihapus tetapi teksnya dipertahankan.
- **Link aman**: hanya `http(s):`, `mailto:`, `tel:`, dan path same-origin; `javascript:`, `data:`, `vbscript:`, `//`, serta control character ditolak. Link diberi `rel="noopener noreferrer"`.
- **Nesting valid**: paragraf bersarang ditutup otomatis, tag yang tidak ditutup diseimbangkan, dan paragraf kosong dibuang.
- **Teks polos**: nilai lama tanpa tag diubah menjadi `<p>` dengan `<br>` untuk baris baru. Nilai `<p><br></p>` dianggap kosong.
- **Metadata SEO**: `richTextToPlainText()` dipakai untuk deskripsi Open Graph/Twitter di halaman case study, sehingga metadata tidak berisi tag HTML.
- **Konsisten antara server dan client**: sanitizer tidak memakai DOM, sehingga output build dan hydration sama dan tidak menimbulkan hydration mismatch.
- **Konteks render**: `renderRichTextBlock()` untuk blok paragraf/list/heading; `renderRichTextInline()` untuk teks inline satu baris.
- Styling `.md-content` di `app/globals.css` mencakup strong/b, em/i, del/s, heading, list, blockquote, code, dan line break tanpa mengubah layout atau animasi existing.

## Visual editing (Gitara Studio preview)

- Collection `site` dan `approach` memiliki `"preview": true` di `data/schema.json`.
- Elemen yang ditandai `data-gitara="<collectionId>.<fieldKey>"`:
  - `site.tagline`, `site.location`, `site.availability`, `site.role` (di Hero)
  - `approach.label` (di section heading Approach)
- `src/components/system/GitaraPreview.tsx` memanggil `enableGitaraPreview("https://gitaracms.github.io")` setelah mount.
- Untuk pengunjung biasa (bukan iframe) script langsung keluar; tidak ada `contenteditable`, outline, atau perubahan DOM.
- Di dalam iframe Studio, `preview.js` hanya merespons `postMessage` dengan `source === window.parent` dan `origin === "https://gitaracms.github.io"`; balasan hanya dikirim ke origin tersebut. Tidak ada token/credential yang dikirim ke iframe.
- Hanya field bertipe `text`/`textarea` yang dipetakan Studio. Elemen Markdown dan struktur kompleks sengaja tidak ditandai.
- Jika menambah elemen visual-editable baru: pastikan collection `single` dan `preview: true`, field bertipe `text`/`textarea`, elemen target tanpa child elemen (hanya teks), lalu tambahkan `data-gitara="collection.field"` di komponennya.

## CV / Resume PDF (multi-CV)

CV utama tetap `site.resumeUrl` (`file` field, `accept: ".pdf,application/pdf"`, folder `public/`). CV alternatif (per bahasa atau posisi) ditambahkan lewat repeater `site.resumes`:

```json
"resumeLabel": "Main CV",
"resumeUrl": "/resume.pdf",
"resumeFilename": "ATS_Farhan_Nugraha_Software_Engineer.pdf",
"resumes": [
  { "label": "English CV", "file": "/cv-en.pdf", "filename": "CV_Farhan_Nugraha_EN.pdf" }
]
```

- `resumeOptions` di `src/content/site.ts` menggabungkan CV utama (selalu urutan pertama) dan CV alternatif yang path-nya `.pdf` serta tidak duplikat.
- **Satu CV** (kondisi saat ini): pemilih tidak dirender, tombol **Preview Resume** dan **Download PDF** sama seperti sebelumnya.
- **Lebih dari satu CV**: baris tombol label muncul di atas tombol preview/download. Memilih CV mengganti file yang di-preview dan file yang di-download (`download={filename}`).
- **Preview**: klik **Preview Resume** memicu lazy import `src/lib/pdfPreview.ts`, yang memuat PDF.js dari `public/vendor/pdfjs/` lalu merender maksimal 12 halaman ke canvas PNG (sisi terpanjang maksimal 1800px) dan menampilkan leaflet 3D dengan aspect ratio PDF asli. Preview otomatis memuat ulang saat CV berganti.
- PDF.js dan file PDF **tidak diminta sebelum** preview dibuka. Hasil render di-cache per URL di memori.
- **Fallback**: jika PDF gagal dimuat/di-render, preview CV utama memakai gambar lama `site.resumePages` (`public/images/resume/page-*.png`). Gambar lama tidak dihapus. CV alternatif tidak memakai `resumePages`.
- Jika tidak ada CV, tombol **Request Resume** tetap muncul. Jika PDF gagal dan tidak ada `resumePages`, viewer menampilkan pesan error dan tautan **Open PDF** / tombol download tetap tersedia.
- Tidak ada field upload gambar preview manual di schema.

### Mengganti CV

1. Buka Gitara Studio, pilih collection **Profil & Kontak**.
2. Upload PDF baru pada field **CV / Resume Utama (PDF)** (`resumeUrl`). Studio menyimpan file ke `public/` (mis. `public/resume.pdf`) dan menulis path ke `site.json`.
3. Opsional: ubah **Nama File Download Resume Utama** (`resumeFilename`) dan **Label CV Utama** (`resumeLabel`).
4. Untuk CV alternatif, buka repeater **CV Alternatif** (`resumes`), klik **+ Tambah CV Alternatif**, isi label, upload PDF, dan isi nama file download bila perlu. Urutan item = urutan tombol pemilih.
5. Simpan. GitHub Actions akan build ulang dan deploy otomatis.

Tidak perlu mengunggah gambar preview; preview dibuat otomatis dari PDF. File lama `public/resume.pdf` dan `public/images/resume/*` tidak dihapus otomatis.

## Fitur portofolio opsional

Semua fitur di bawah bersifat optional. Jika data kosong atau feature-nya `false`, tidak ada markup yang dirender sehingga tampilan lama tidak berubah.

| Fitur | Data di schema | Tampilan |
|---|---|---|
| Metrik proyek | `works.metrics` (repeater: `label`, `value`, `unit`, `description`) | Grid angka di halaman `/work/[slug]` sebelum body |
| Before & After | `works.beforeImage`, `afterImage`, `beforeLabel`, `afterLabel`, `beforeAlt`, `afterAlt` | Slider perbandingan (mouse, sentuh, keyboard lewat input range). Hanya tampil jika kedua gambar ada. Aspect ratio mengikuti gambar `afterImage` |
| Timeline proyek | `works.timeline` (repeater: `date`, `title`, `description`, `image`) | Daftar berurutan sesuai urutan di Studio |
| Case study | `works.challenge`, `solution`, `impact`, `lessonsLearned`, `responsibilities`, `technologies` | Blok narasi setelah `works.body`; konten lama di `body` tidak diduplikasi |
| Statistik GitHub | `works.repoUrl` + `works.githubStats` | Grid Stars, Forks, bahasa utama, dan tanggal update dari GitHub Public API tanpa token |
| Testimoni | koleksi `testimonials` | Kartu di section **Recognition** beranda (`featured: true`) dan di halaman proyek sesuai `projectSlug` |
| Sertifikat | koleksi `certificates` | Kartu di section **Recognition** beranda (`featured: true`) dengan tautan kredensial dan PDF |
| Media sosial dinamis | repeater `site.socials` | Urutan dan jumlah platform mengikuti urutan di Studio; ikon `select` dengan fallback `website` |
| Availability | `site.availability` + `site.availabilityStatus` (`select`) | Teks lama tetap dipakai; status menjadi fallback jika teks kosong |
| Proyek terkait | urutan `works` + `category`/`tags` | **More Works** mendahulukan proyek dengan kategori sama atau tag yang sama (proyek aktif selalu dikecualikan), lalu melengkapi dengan urutan daftar. `features["works.related"] = false` mengembalikan urutan lama |

### Statistik GitHub

- Hanya memakai endpoint publik `https://api.github.com/repos/<owner>/<repo>` tanpa header `Authorization`; tidak ada token atau PAT yang dibaca, dikirim, atau disimpan ke frontend.
- Data disimpan sementara di `sessionStorage` per repo (TTL 5 menit) supaya pindah halaman tidak memanggil API lagi.
- Ada state loading, pesan gagal jaringan, dan pesan khusus saat rate limit GitHub tercapai (`403`/`429` dengan `x-ratelimit-remaining: 0`). Tautan **Open repository** selalu tersedia.
- Jika `repoUrl` bukan URL GitHub yang valid, blok tidak dirender.

### Menambah konten fitur baru dari Studio

1. Buka collection yang dituju (`Portfolio / Case Studies`, `Testimonials`, `Certificates`, atau `Profil & Kontak`).
2. Isi field opsional atau tambah item repeater lalu simpan.
3. Untuk menampilkan testimoni/sertifikat di beranda, centang `featured` dan `enabled`. Item dengan `enabled: false` disembunyikan dari situs tetapi tetap tersimpan.
4. Untuk mematikan fitur tanpa menghapus data, ubah nilainya di blok `features` pada `data/schema.json` menjadi `false`.

Contoh JSON untuk `testimonials.json` (isi dengan data asli, jangan mengarang):

```json
[
  {
    "name": "Nama Lengkap",
    "role": "Jabatan",
    "company": "Perusahaan",
    "avatar": "/images/testimonials/foto.jpg",
    "testimonial": "<p>Kutipan testimoni.</p>",
    "rating": 5,
    "projectSlug": "kominfo-meeting-room",
    "featured": true,
    "enabled": true
  }
]
```

## Menghubungkan Gitara Studio

1. Buka [Gitara Studio](https://gitaracms.github.io) dan tambahkan workspace:
   - Owner: `HHHAAAANNNNN`
   - Repo: `HHHAAAANNNNN.github.io`
   - Branch: `main`
   - Live URL: `https://hhhaaaannnnn.github.io/`
2. Gunakan Fine-grained PAT dengan izin **Contents** dan **Actions** Read & Write hanya untuk repo tersebut. PAT disimpan di Studio, **tidak pernah** ditulis ke repo/website ini.
3. Studio membaca `data/schema.json` dari root repo. Collection `single` menunjuk ke satu file JSON; `list` menunjuk ke array JSON.
4. Setiap simpan = commit ke `main`; workflow GitHub Actions membangun ulang `out/` dan deploy ke Pages.
5. Preview visual: dari form collection `site` atau `approach`, klik **Edit di situs** di Studio. Studio membuka iframe situs live dan menyinkronkan field yang ditandai `data-gitara`.

Schema ini memakai kemampuan Studio terbaru sehingga semua item bisa **ditambah, diedit, dihapus, diurutkan, diduplikasi**, dengan **undo/redo**, **media library**, dan **riwayat konten** (maksimal 20 commit per file). Tidak ada dashboard admin lokal; semua pengelolaan terjadi di Gitara Studio.

## Menambah field atau collection

### Field baru

1. Tambahkan properti di file JSON terkait (mis. `src/content/data/site.json`).
2. Tambahkan field di `data/schema.json` pada collection yang sesuai dengan tipe yang didukung.
3. Pastikan field benar-benar dipakai di frontend (type di `src/types`, normalisasi di `src/content/*.ts`, lalu render di komponen).
4. Jika field `text`/`textarea` ingin visual-editable, tambahkan marker `data-gitara` pada elemen teks sederhana dan pastikan collection `preview: true`.
5. Jalankan `npm run typecheck`, `npm test`, dan `npm run build`.

### Collection baru

1. Buat JSON di `src/content/data/`.
2. Buat modul tipenya di `src/content/` dan normalisasi bila perlu.
3. Render datanya di komponen yang sesuai.
4. Daftarkan collection di `data/schema.json` (`id`, `label`, `file`, `type: "single" | "list"`, `itemLabel` untuk list, `fields`). Gunakan hanya tipe field yang didukung.
5. Pertahankan field nested/array objek di luar schema bila tidak didukung, atau normalisasi di modul konten.

## Aset

- `public/images/brand/` - foto profil (dikelola dari `about.image`).
- `public/images/editorial/` - foto about/quote/marquee; `note-*.svg` adalah tile tipografi.
- `public/images/works/` - cover, process map, hasil proyek, gambar before/after dan timeline (via schema works).
- `public/images/testimonials/`, `public/images/certificates/` - bonus folder unggahan untuk avatar testimoni dan gambar sertifikat (dibuat saat file pertama diunggah dari Studio).
- `public/images/resume/page-*.png` - fallback preview lama; jangan dihapus.
- `public/fonts/` - Clash Display woff2 (400/500/600/700), self-hosted lewat `next/font/local`.
- `public/resume.pdf` - PDF CV default.
- `public/vendor/pdfjs/` - PDF.js legacy build + license (vendored, bukan CDN).
- `assets/uploads/.gitkeep` - folder upload lama dipertahankan.

Upload media dari Studio memakai folder yang ditentukan di schema (`public`, `public/images/brand`, `public/images/works`) dan menyimpan path `public/...` di JSON. Helper `asset()` menghapus prefix `public/` saat render.

## Contact form

Form memvalidasi Name/Email/Message (HTML5), punya honeypot `_gotcha`, dan saat submit membuka compose email (Gmail compose atau `mailto:`) ke alamat `site.email`. Karena situs statis tanpa server, pengiriman terjadi dari aplikasi email pengunjung; tidak ada layanan form pihak ketiga.

## Tests

```bash
npm test
```

Test berjalan dengan Node built-in test runner (`tests/*.test.mjs`):

- `tests/cms.test.mjs` - memakai mock GitHub API (bukan production): CRUD add/edit/delete lewat `GitCMS`/`Gitara`, `createOnly`, public reader tanpa PAT, upload PDF ke `public/resume.pdf`, preservasi field nested, dan pengecekan tidak ada credential di source/build.
- `tests/markdown.test.mjs` - render inline/block, escaping raw HTML, penolakan skema link berbahaya, atribut link aman, dan degradasi gambar ke alt text.
- `tests/richtext.test.mjs` - sanitasi Rich Text (script/iframe/img/event handler), perbaikan nested paragraph, tag format, link aman, teks polos, output inline, dan teks polos metadata.
- `tests/schema.test.mjs` - validasi tipe field (termasuk `select`, `boolean`, `date`, `rating`, `repeater` bersarang, `relation`), field schema benar-benar ada di JSON dan dipakai frontend, preservasi field legacy, marker visual editing, aturan field PDF CV, serta tipe field Rich Text/Markdown.
- `tests/migration.test.mjs` - kompatibilitas mundur (10 collection, 6 slug, key lama), preservasi field unknown, validasi `features` dan conditional `when`, repeater bersarang, relasi proyek, multi-CV PDF, empty optional fields, kegagalan/rate limit GitHub API, konfigurasi static export, dan seluruh halaman `/work/[slug]`.
- `tests/helpers/transpile.mjs` - memuat modul TypeScript tanpa dependency tambahan memakai `typescript.transpileModule`.

Pengecekan browser (Playwright) tidak di-commit karena environment browser bersifat eksternal; lakukan smoke test manual atau jalankan pengujian browser terhadap `out/` sebelum rilis bila mengubah UI. Hasil verifikasi migrasi terakhir dicatat di `MIGRATION.md`.

## Deployment (GitHub Pages)

`next.config.ts` memakai `output: "export"` dan `images.unoptimized: true`, menghasilkan situs statis di `out/`. Workflow `.github/workflows/deploy.yml` build dan deploy ke GitHub Pages pada push ke `main` (dan `workflow_dispatch`).

- Di repo: **Settings -> Pages -> Source: GitHub Actions**.
- Untuk project site (`https://<user>.github.io/<repo>/`), workflow otomatis set `NEXT_PUBLIC_BASE_PATH=/<repo>`.
- Tambahkan repository variable `NEXT_PUBLIC_SITE_URL` bila ingin origin absolut untuk Open Graph (default: `siteUrl` di `site.json`, lalu `https://hhhaaaannnnn.github.io`).
- Untuk preview lokal subpath: set `NEXT_PUBLIC_BASE_PATH=/<repo>` di `.env.local` sebelum `npm run build`.
- Situs live: <https://hhhaaaannnnn.github.io/>.

## Struktur folder

```text
app/
  layout.tsx, page.tsx, not-found.tsx, globals.css
  contact/page.tsx
  work/page.tsx, work/[slug]/page.tsx
core/
  git-cms.js, git-cms.d.ts        # upstream Gitara CMS core (verbatim)
  markdown.js, markdown.d.ts      # bundled marked + DOMPurify (upstream)
preview.js, preview.d.ts          # upstream visual editing bridge (verbatim)
data/
  schema.json                     # kontrak collection/field untuk Studio
assets/uploads/.gitkeep
public/
  fonts/, images/, vendor/pdfjs/, resume.pdf, favicon.*, .nojekyll
src/
  components/
    layout/    Nav, Clock, Footer, Marquee, SectionHeader, MotionProvider...
    home/      Hero, HeroMotion, Approach, ApproachCarousel, ClientMarquee,
               Portfolio, About, AboutStage, ResumeLeaflet, Services,
               QuoteGallery, Experience, ImageMarquee, Tools, SkillBar, CTA
    home/      ... Recognition (testimoni + sertifikat)
    work/      WorkCard, CaseStudyHeader, MetaRow, CaseBody, MoreWorks,
               ProjectMetrics, BeforeAfterSlider, ProjectTimeline,
               CaseStudyNarrative, GithubRepoStats, WorkTestimonials
    contact/   ContactForm, ContactInfoGrid
    system/    GitaraPreview
    ui/        Reveal, Parallax, ScrollShift, ScrollProgress, CustomCursor,
               BrandIcon, TestimonialCard
  content/     typed content modules, features.ts, normalize.ts, data/*.json
  lib/         asset(), cn(), gitara.ts, github.ts, markdown.ts, richtext.ts,
               pdfPreview.ts, smoothScroll(), useHydratedReducedMotion.ts
  types/       shared content types
tests/         unit tests (mock CMS, Markdown, Rich Text, schema, migrasi)
```

## Kompatibilitas mundur

- Struktur JSON lama, nama file, dan path aset lama dipertahankan; tidak ada data pengguna yang dimigrasi paksa. Field `richtext` lama yang masih teks polos tetap dirender sebagai paragraf.
- Properti unknown/nested tidak dihapus Studio dan tetap dipakai frontend (lihat daftar di atas).
- Field URL di schema bertipe `text` sehingga tidak bergantung pada tipe `url` lama.
- `site.resumePages` dan gambar `public/images/resume/*` tetap ada sebagai fallback PDF preview.
- `socials`, `coverVideo`, `body`, `links`, `paragraphs`, `facts`, `phases`, `approach`, `story` tetap berfungsi. Bentuk JSON `socials` tidak berubah, hanya dikelola lewat repeater.
- Semua field baru bersifat opsional. Konten yang belum mengisi field baru menghasilkan HTML yang sama seperti sebelum migrasi (dibuktikan dengan membandingkan `out/` sebelum dan sesudah migrasi; lihat `MIGRATION.md`).
- `features` bernilai `true`/tidak dicantumkan = perilaku lama. Mengubah nilai menjadi `false` hanya menyembunyikan kontrol dan tampilan, tidak menghapus data.
- Website tidak memerlukan Studio saat runtime; jika data/Studio tidak tersedia, situs tetap statis dan berfungsi dari build terakhir.
- Export `GitCMS` dipertahankan dan `Gitara` tersedia sebagai alias.

## Troubleshooting & rollback

- **Preview CV gagal**: pastikan `public/resume.pdf` ada dan valid, `public/vendor/pdfjs/` ikut ter-deploy. Jika PDF.js gagal, situs otomatis memakai `site.resumePages`. Link **Open PDF** dan **Download PDF** tetap bisa dipakai. Untuk CV alternatif, pastikan path berakhiran `.pdf` dan tidak sama dengan CV utama.
- **Statistik GitHub kosong**: pastikan `repoUrl` berupa URL `https://github.com/<owner>/<repo>` dan `githubStats` dicentang. Repo privat atau rate limit GitHub (60 permintaan/jam per IP) menampilkan pesan fallback; coba lagi setelah beberapa menit.
- **Section baru tidak muncul**: periksa `features` di `data/schema.json` (harus `true` atau tidak dicantumkan) dan pastikan field/repeater terkait benar-benar berisi data.
- **Urutan More Works berubah**: itu fitur proyek terkait (kategori + tag). Set `"works.related": false` di `features` untuk kembali ke urutan daftar.
- **Gambar/aset 404**: cek path di JSON (`public/...` atau `/...`) dan pastikan file ada di `public/`. Jalankan `npm run build` lalu cek `out/`.
- **Visual editing tidak muncul**: pastikan halaman dibuka di iframe dari origin persis `https://gitaracms.github.io`, collection `preview: true`, field `text`/`textarea`, dan marker `data-gitara` ada di elemen teks tanpa child elemen.
- **Deploy tidak terbarui**: cek tab Actions pada commit terakhir; pastikan Pages source = GitHub Actions dan PAT Studio punya izin Contents + Actions.
- **Subpath GitHub Pages salah**: set `NEXT_PUBLIC_BASE_PATH` saat build atau biarkan workflow menghitung dari nama repo.
- **Rollback**: `git revert <commit>` lalu push ke `main`, atau deploy ulang commit stabil sebelumnya (`e038afc` adalah commit sebelum migrasi Gitara) melalui Actions `workflow_dispatch`. Jangan mengubah repository framework Gitara.

## Motion & accessibility

- Framer Motion reveals, carousel, dan leaflet CV menghormati `prefers-reduced-motion`; CSS mematikan animasi marquee dan smooth scroll saat reduced motion.
- Hook `useHydratedReducedMotion` memastikan branch SSR dan client konsisten untuk menghindari hydration mismatch.
- Marquee menduplikasi daftar dengan `aria-hidden="true"` pada salinan loop dan berhenti saat hover.
- Tipe display memakai `clamp()`; media memakai aspect-ratio tetap; layout tidak overflow horizontal di 320px (heading uppercase menyesuaikan di bawah 340px).
- Semantik landmark, skip link, focus ring, kontrol berlabel, dan role progress dipertahankan.
