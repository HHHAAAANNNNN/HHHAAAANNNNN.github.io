# Migrasi Gitara Framework (Desember 2026)

Dokumen ini mencatat migrasi portofolio `HHHAAAANNNNN.github.io` ke Gitara Framework terbaru. Migrasi bersifat **additive dan backward compatible**: tidak ada `gitara init`, tidak ada data lama yang ditimpa, dan situs tetap Next.js static export ke GitHub Pages.

## Ringkasan

- Upstream acuan: [`gitaracms/gitaracms.github.io`](https://github.com/gitaracms/gitaracms.github.io) branch `main`, commit `20364a8148279310a85402620636cdbd2f21791b` (27 Desember 2026).
- Referensi implementasi: commit `bfe2bcdfe169ff88d29738c77c7f46716b6efa90` di `naufalalamsyah453/naufalalamsyah453.github.io` (pola schema: `features`, repeater CV, metrik, before/after, timeline, GitHub stats, testimoni, sertifikat).
- `core/git-cms.js` dan `preview.js` dicek byte-per-byte terhadap upstream `main` dan sudah identik; tidak diubah. Modul Studio terbaru (`gitara-forms.js`, `gitara-pages.js`, `studio-fields.js`, `studio-tools.js`, `studio-session.js`, `core/starters.js`) dipelajari sebagai kontrak schema; situs statis tidak memuatnya karena tidak memakai widget HTML/forms Gitara.
- Tidak ada dependency npm baru, backend, database, atau layanan berbayar.

## Perubahan file

| File | Perubahan |
|---|---|
| `data/schema.json` | Tambah blok `features`; field baru `site.resumeLabel`, `site.availabilityStatus`, repeater `site.resumes`, repeater `site.socials`; field baru `works.metrics`, `works.timeline`, `works.beforeImage`/`afterImage`/`beforeLabel`/`afterLabel`/`beforeAlt`/`afterAlt`, `works.challenge`/`solution`/`impact`/`lessonsLearned`/`responsibilities`/`technologies`, `works.repoUrl`/`githubStats`; collection baru `testimonials` dan `certificates` |
| `src/content/data/testimonials.json`, `certificates.json` | File baru, array kosong (tidak ada data karangan) |
| `src/content/features.ts` | Resolver `features` untuk frontend, aturan sama dengan Studio |
| `src/content/site.ts` | `availabilityStatus`, `availabilityLabel`, `resumeOptions` (multi-CV), `socials` dinamis dengan fallback ikon |
| `src/content/works.ts` | Normalisasi `metrics`, `timeline`, `beforeAfter`, `caseStudy`, `repoUrl`, `githubStats`; `getNextWorks` mendahulukan proyek terkait (kategori + tag) dan bisa dimatikan lewat `features["works.related"]` |
| `src/content/testimonials.ts`, `certificates.ts` | Loader baru dengan filter `enabled` |
| `src/content/home.ts` | Copy untuk pemilih CV, metrics, timeline, before/after, GitHub, testimoni, sertifikat |
| `src/types/index.ts` | Tipe baru `ProjectMetric`, `ProjectTimelineEntry`, `BeforeAfter`, `CaseStudyNarrative`, `ResumeOption`, `Testimonial`, `Certificate`; `SocialIcon` menerima platform dinamis |
| `src/components/work/*` | `ProjectMetrics`, `BeforeAfterSlider`, `ProjectTimeline`, `CaseStudyNarrative`, `GithubRepoStats`, `WorkTestimonials` |
| `src/components/home/Recognition.tsx` | Section testimoni + sertifikat (hanya dirender jika ada item `featured`) |
| `src/components/home/AboutStage.tsx` | Pemilih multi-CV, preview/downlod ikut berganti, cache PDF per URL |
| `src/components/home/Hero.tsx` | Memakai `availabilityLabel` (teks lama tetap diprioritaskan) |
| `src/components/ui/TestimonialCard.tsx`, `BrandIcon.tsx` | Kartu testimoni baru, ikon fallback untuk platform tanpa glyph |
| `app/work/[slug]/page.tsx` | Render blok fitur baru secara kondisional |
| `app/page.tsx` | Tambah `<Recognition />` (tidak menghasilkan markup saat data kosong) |
| `tests/schema.test.mjs` | Dukungan tipe field baru, field opsional, dan repeater bersarang |
| `tests/migration.test.mjs` | Test khusus migrasi (lihat bagian Pengujian) |
| `tests/helpers/transpile.mjs` | Helper memuat modul TypeScript di Node test runner |
| `README.md` | Dokumentasi Gitara terbaru, schema, fitur, multi-CV, feature flags, kompatibilitas |

## Pemetaan data

Tidak ada key lama yang dipindah atau diganti nama. Semua field baru bersifat opsional dan berada di file yang sama (`src/content/data/`).

| Kebutuhan | Field lama (tetap) | Field baru |
|---|---|---|
| CV utama | `site.resumeUrl`, `site.resumeFilename` | `site.resumeLabel` |
| CV alternatif | `site.resumePages` (fallback preview) | `site.resumes[]` (`label`, `file`, `filename`) |
| Media sosial | `site.socials[]` (bentuk JSON sama) | repeater `site.socials` di schema |
| Availability | `site.availability` (teks) | `site.availabilityStatus` (select, fallback) |
| Metrik proyek | - | `works[].metrics[]` |
| Before & after | - | `works[].beforeImage`/`afterImage`/`beforeLabel`/`afterLabel`/`beforeAlt`/`afterAlt` |
| Timeline | `works[].body` (blok prose) | `works[].timeline[]` |
| Case study | `works[].summary`, `works[].body` | `works[].challenge`/`solution`/`impact`/`responsibilities`/`technologies`/`lessonsLearned` |
| GitHub | `works[].livePreview`, `works[].links` | `works[].repoUrl`, `works[].githubStats` |
| Testimoni | - | collection `testimonials` (`projectSlug` = relation ke `works.slug`) |
| Sertifikat | - | collection `certificates` |
| Proyek terkait | urutan `works[]`, `category`, `tags` | perhitungan di `getNextWorks` (bisa dimatikan) |

Properti yang tetap di luar schema dan tetap dibaca frontend: `site.resumePages`, `about.kicker/title/paragraphs/facts`, `approach.title/phases`, `works.body/coverVideo/links/featured`, `experience.id/current`, `services.id/index`, `tools.id`, `story.json`.

## Perilaku kosong (zero UI change)

- Semua komponen baru punya guard (`return null`) saat datanya kosong.
- `Recognition` tidak dirender saat tidak ada testimoni/sertifikat `featured`.
- Pemilih CV hanya muncul saat ada lebih dari satu CV.
- Before/after hanya muncul saat kedua gambar ada.
- Statistik GitHub hanya muncul saat `repoUrl` valid dan `githubStats` aktif.
- Tidak ada testimoni, sertifikat, angka, atau pengalaman karangan di konten.

## Hasil pengujian

Dijalankan dari root repo:

| Perintah | Hasil |
|---|---|
| `npm run typecheck` (`tsc --noEmit`) | Lulus, tanpa error |
| `npm run lint` (`eslint .`) | Lulus, tanpa error |
| `npm test` (`node --test tests/`) | 37 test lulus, 0 gagal |
| `npm run build` (`next build`, static export) | Lulus, 11 halaman statis (termasuk 6 `/work/[slug]`) |

Test baru di `tests/migration.test.mjs` mencakup:

- backward compatibility: 10 collection, 6 slug proyek, key lama (`socials`, `resumePages`, `resumeUrl`, `resumeFilename`, `works.body`, `coverVideo`, `links`, `featured`) tetap ada;
- preservasi unknown fields: key legacy tetap di luar schema dan tidak dihapus;
- validasi schema: tipe field hanya yang didukung upstream, repeater wajib punya sub-field, `select` punya opsi, `relation` punya `collection`/`valueKey`;
- conditional visibility: `when` hanya menunjuk field sekitarnya dan hasilnya tersembunyi saat kosong (before/after, GitHub);
- nested repeater: `works.metrics` dan `works.timeline` (termasuk `richtext` dan `image` di dalam timeline);
- project relation: `testimonials.projectSlug` → `works.slug`;
- multi-CV PDF: `resumeUrl` tetap `file` PDF di folder `public`, `resumes` repeater PDF, kode pemilih & cache PDF ada;
- empty optional fields: data baru kosong dan komponen tetap punya guard;
- GitHub API failure: sukses, `403` + rate limit habis, error jaringan, URL tidak valid, dan cache `sessionStorage` mencegah permintaan kedua;
- static export: `output: "export"`, `trailingSlash: true`, `images.unoptimized`, `NEXT_PUBLIC_BASE_PATH`, workflow Pages;
- seluruh halaman `/work/[slug]`: `generateStaticParams`, `dynamicParams = false`, dan (saat `out/` ada) setiap slug punya `index.html` dengan judul proyek.

### Bukti zero UI change

Build sebelum migrasi (commit `249472b`) dan sesudah migrasi dibandingkan pada level HTML statis (tag `<script>`/`<link>` dan whitespace dinormalisasi):

| Halaman | Sebelum vs sesudah |
|---|---|
| `/`, `/contact`, `/work`, `404` | Identik |
| `/work/pelindo-workload-priority-time`, `/work/whatsapp-financial-tracker`, `/work/yolo-v4-plothole-detection` | Identik |
| `/work/go-commerce`, `/work/kominfo-meeting-room`, `/work/nourish-hub` | Beda hanya pada kartu **More Works** (urutan proyek terkait kategori/tag) |

Perbedaan More Works adalah fitur yang diminta (rekomendasi berdasarkan kategori dan tag, proyek aktif dikecualikan). Set `features["works.related"] = false` untuk kembali ke urutan daftar.

### Uji fitur dengan fixture sementara

Data fixture (metrik, timeline, before/after, case study, repo GitHub, testimoni, sertifikat, CV kedua) dimasukkan sementara, build dijalankan, lalu file JSON dipulihkan dan file fixture dihapus. Hasil:

- semua blok baru muncul di HTML `/work/yolo-v4-plothole-detection` dan beranda (`Recognition`, pemilih CV);
- dengan semua `features` diset `false`, tidak satu pun string fixture muncul di HTML; urutan **More Works** kembali ke urutan daftar (sama dengan baseline), dan daftar sosial ikut disembunyikan karena `site.socials` ikut dimatikan;
- hanya satu CV → pemilih tersembunyi; dua CV → kedua label muncul.

Tidak ada data fixture yang di-commit.

### Yang belum diverifikasi

- **Pengujian browser dan screenshot pada 320/360/390/768/1280/1920 px belum dijalankan.** Environment ini tidak punya browser (Chrome/Playwright tidak tersedia). Karena CSS tidak berubah dan markup halaman lama identik dengan baseline, risiko regresi visual rendah, tetapi tetap perlu smoke test manual di perangkat/DevTools sebelum dianggap final.
- Statistik GitHub diuji dengan `fetch` tiruan; angka nyata bergantung pada repo publik yang diisi nanti.

## Rollback

1. Cepat (tanpa revert): set semua nilai di blok `features` pada `data/schema.json` menjadi `false`. Frontend berhenti merender semua fitur baru; data tetap ada.
2. Kembalikan kode: `git revert <commit-migrasi>` lalu push ke `main`. Workflow GitHub Actions membangun ulang dari commit itu.
3. Deploy ulang commit stabil sebelumnya (`249472b`, migrasi Gitara Rich Text) lewat **Actions → Deploy to GitHub Pages → Run workflow** (`workflow_dispatch`).
4. File data baru (`testimonials.json`, `certificates.json`) boleh dibiarkan; keduanya array kosong dan tidak memengaruhi build lama. `data/schema.json` versi lama tidak mengenal collection ini, jadi tidak ada konflik.

Jangan mengubah repository framework Gitara.
