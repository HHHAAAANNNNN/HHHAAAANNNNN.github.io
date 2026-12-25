# Porto - Farhan Nugraha

Dark editorial personal portfolio built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion, iconoir-react, and self-hosted Clash Display. Content is GitCMS-compatible and can be managed from the [portoupdater.github.io](https://github.com/HHHAAAANNNNN/portoupdater.github.io) admin control panel.

## Routes

| Route | Description |
|---|---|
| `/` | Long-scroll portfolio: hero, approach carousel, clients marquee, selected work, about, services, quote gallery, experience, image marquee, tools, CTA |
| `/work` | Index of all case studies |
| `/work/[slug]` | Statically generated case studies with problem → experience → solution → conclusion blocks, optional gallery, project meta, next-work cards, CTA |
| `/contact` | Contact intro, email-draft lead form (`mailto:`), info grid |
| `404` | Static not-found page |

## Getting started

Requires Node.js `>=20.19`.

```bash
npm install
npm run dev        # http://localhost:3000
```

Optional: copy `.env.example` to `.env.local` and set:

```bash
# Only for GitHub Pages project sites, e.g. /hann-personal-porto
NEXT_PUBLIC_BASE_PATH=

# Absolute site origin used for Open Graph / metadata URLs
NEXT_PUBLIC_SITE_URL=
```

The contact form needs no service or API key: on submit it opens the visitor's email app with a pre-filled draft addressed to the email in `src/content/data/site.json`.

## Scripts

```bash
npm run dev          # start dev server
npm run build        # static build into ./out
npm run start        # serve ./out with `npx serve out`
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm run format       # Prettier
```

## Content & assets

All dynamic lists and editable content live in typed JSON files under `src/content/data/`, re-exported with TypeScript types by thin modules under `src/content/`. Components read from these modules and do not hardcode editable content.

| JSON file | Re-exported by | Contains | Panel collection (`data/schema.json`) |
|---|---|---|---|
| `src/content/data/site.json` | `src/content/site.ts` | Name, role, location, contact details, resume PDF & preview sheets, social links, GitHub/WhatsApp URLs | `site` (`single`): name, shortName, productName, role, tagline, location, availability, email, resumeUrl (PDF upload), resumeFilename, siteUrl, githubUrl, whatsappUrl |
| `src/content/data/about.json` | `src/content/about.ts` | About statement, portrait image, paragraphs, facts | `about` (`single`): statement, image (portrait upload), imageAlt |
| `src/content/data/works.json` | `src/content/works.ts` | Case studies: slug, meta, summary, cover, optional gallery, body blocks, tags | `works` (`list`): slug, title, category, date, year, client, duration, summary, cover, gallery, tags, livePreview, livePreviewLabel |
| `src/content/data/experience.json` | `src/content/experience.ts` | Experience timeline entries | `experience` (`list`): role, company, period, start, end, description |
| `src/content/data/services.json` | `src/content/services.ts` | Services list (array) | `services` (`list`): title, description |
| `src/content/data/clients.json` | `src/content/clients.ts` | Client marquee list | `clients` (`list`): name, sector |
| `src/content/data/tools.json` | `src/content/tools.ts` | Tools with proficiency | `tools` (`list`): name, category, proficiency, description |
| `src/content/data/approach.json` | `src/content/approach.ts` | Three-phase approach content | Not in schema (nested data; edit directly) |
| `src/content/data/story.json` | `src/content/story.ts` | Quote, gallery collage, image marquee items | Not in schema (nested data; edit directly) |

Static UI copy lives in `src/content/home.ts`, `src/content/contact.ts`, and `workIndex` inside `src/content/works.ts`.

### Optional / empty values

All JSON is normalized at the content boundary (`src/content/normalize.ts`) before it reaches components, so the frontend tolerates empty, missing, or wrongly typed fields saved by the admin panel:

- Blank list rows are skipped instead of rendering empty cards (works with no title/summary/cover/body/tags/links, experience entries with no role/company/description, services/tools/clients with no content).
- Missing `id`/`index` values are generated, tags/gallery/deliverables/paragraphs accept arrays or newline-separated strings, and proficiency is clamped to `0–100`.
- An empty `cover` on a work renders a "Cover coming soon" placeholder instead of a broken image; invalid `coverVideo`, body blocks, and links are dropped.
- Empty `gallery` hides the project gallery section; gallery images are rendered on the case study page. Empty `tags` hides the tags row and empty project meta cells are omitted.
- Empty `resumeUrl` hides the resume preview/download buttons and shows **Request Resume**; `resumePages` preview sheets are preserved in `site.json`.
- Empty `about.image` renders a portrait placeholder; empty paragraphs/facts are hidden.
- Empty `quote` gallery/marquee/sections are hidden gracefully, and the quote gallery handles fewer than three images without crashing.
- Empty `site.email`/`whatsappUrl`/`socials` omit their contact rows and links; invalid `timeZone` falls back to `Asia/Jakarta`.

### Adding or editing a case study

1. Preferred: edit/add the entry from the **Portfolio / Case Studies** collection in portoupdater, or edit `src/content/data/works.json` directly.
2. Use a unique lowercase slug (e.g. `my-project`) — it becomes `/work/my-project/`.
3. Upload cover/gallery images from the panel (they are written to `public/images/works/` and stored in JSON as `public/images/works/<file>`) or place files in `public/images/works/` and reference them with absolute paths like `/images/works/my-project-cover.jpg`. The `asset()` helper in `src/lib/asset.ts` strips `public/` so both formats resolve correctly after build.
4. Body blocks (`prose` / `image` / `demo`), `coverVideo`, `links`, and `featured` are preserved by the panel when editing list items, but are edited directly in `works.json`.
5. The homepage grid, `/work` index, static params, metadata, and "More Works" navigation update automatically. Case-study cover ratio is `960 / 459`.

## Portoupdater / GitCMS integration

This repository follows the portoupdater target structure so it can be registered as a workspace in the admin panel (one-to-many GitCMS):

```text
core/git-cms.js        # Public reader copied from portoupdater (no PAT needed)
data/schema.json       # Collection + field contract read by the admin panel
assets/uploads/.gitkeep
src/content/data/*.json  # Content files pointed to by data/schema.json
```

- **Workspace settings**: owner `HHHAAAANNNNN`, repo `HHHAAAANNNNN.github.io`, branch `main`, live URL `https://hhhaaaannnnn.github.io/`. Use a Fine-Grained PAT with **Contents** and **Actions** Read & Write scoped to this repository. (If the site is ever moved to a project repository, use that repo name and `https://<user>.github.io/<repo>/`.)
- **Schema discovery**: portoupdater reads `data/schema.json` from the repo root. Each collection points at the existing JSON file in `src/content/data/`, so there are no duplicate content files.
- **Preserved fields**: keys not listed in the schema (for example `body`, `coverVideo`, `links`, `socials`, `resumePages`, `about.paragraphs`, `about.facts`) are not deleted by the panel when saving.
- **Uploads**: schema media fields use Next.js folders: `resumeUrl` → `public/`, `about.image` → `public/images/brand/`, works `cover`/`gallery` → `public/images/works/`. The site strips the leading `public/` at render time.
- **Saving = commit**: each save commits the JSON (and any pending uploads) to `main`; the GitHub Actions deploy workflow rebuilds and redeploys GitHub Pages automatically. The workflow also has `workflow_dispatch`, so it appears in the panel's **Deploy & Workflow** section.
- **Preview note**: `core/git-cms.js` is the public reader from portoupdater. Next.js imports the JSON directly at build time (the documented option for static Next.js sites), so runtime fetching is not required.

### Adding another collection

1. Add a JSON file under `src/content/data/` and import it from a module in `src/content/`.
2. Register it in `data/schema.json` with `id`, `label`, `file` (repo-relative path), `type` (`single` or `list`), `itemLabel`, and `fields`.
3. Keep fields flat (`text`, `textarea`, `number`, `url`, `tags`, `image`, `gallery`, `file`) — nested objects/arrays should stay out of the schema or be normalized in the corresponding `src/content/*.ts` module.

### Replacing assets

- `public/images/brand/avatar.jpg`, `portrait.jpg` - profile photos (or manage portrait via `about.image`).
- `public/images/editorial/` - about/quote/marquee photos; `note-*.svg` are typographic placeholder tiles.
- `public/images/works/` - covers, process maps, outcomes, project photos.
- `public/fonts/` - Clash Display woff2 (weights 400/500/600/700), self-hosted through `next/font/local`.
- `public/resume.pdf` - downloadable resume file referenced by `resumeUrl` in `src/content/data/site.json`, paired with sheet preview images in `public/images/resume/page-*.png`.

### Contact form (no backend)

The form validates required Name/Email/Message fields (HTML5), includes a hidden `_gotcha` honeypot, and on submit builds a `mailto:` draft (subject + body with name, email, and message) addressed to `site.email`, then opens the visitor's default email app. A confirmation panel appears with the draft link, a direct email link, and an "Edit Message" reset. Because the static site has no server, delivery happens from the visitor's own email client - no third-party form service is used.

To change the destination inbox, update `email` in the **Profil & Kontak** collection from portoupdater or edit `src/content/data/site.json`.

## Deployment (GitHub Pages)

`next.config.ts` uses `output: "export"` and `images.unoptimized: true`, producing a static site in `out/`. The workflow in `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on pushes to `main`.

- In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
- For a project site (`https://<user>.github.io/<repo>/`), the workflow automatically sets `NEXT_PUBLIC_BASE_PATH=/<repo>`.
- Add `NEXT_PUBLIC_SITE_URL` as a repository **variable** if you want absolute Open Graph URLs to use a specific origin (defaults to `siteUrl` in `site.json`, then `https://hhhaaaannnnn.github.io`).
- For local production preview of a subpath build, set `NEXT_PUBLIC_BASE_PATH=/<repo>` in `.env.local` before `npm run build`.

## Project structure

```text
app/
  layout.tsx, page.tsx, not-found.tsx, globals.css
  contact/page.tsx
  work/page.tsx, work/[slug]/page.tsx
src/
  components/
    layout/    Nav, Clock, Footer, Marquee, SectionHeader
    home/      Hero, Approach, ApproachCarousel, ClientMarquee, Portfolio,
               About, Services, QuoteGallery, Experience, ImageMarquee,
               Tools, CTA
    work/      WorkCard, CaseStudyHeader, MetaRow, CaseBody, MoreWorks
    contact/   ContactForm, ContactInfoGrid
    ui/        Reveal, Wordmark, LogoMark, BrandIcon
  content/     typed content modules, normalize.ts, data/*.json
  lib/         asset(), cn(), smoothScroll()
  types/       shared content types
core/
  git-cms.js   Public reader from portoupdater
data/
  schema.json  GitCMS schema for portoupdater admin
assets/uploads/
public/
  fonts/, images/, favicon.*, .nojekyll
```

## Motion & accessibility notes

- Framer Motion reveals and the approach carousel respect `prefers-reduced-motion`; CSS disables marquee animation and smooth scrolling under reduced motion.
- Marquees duplicate their list with `aria-hidden="true"` on the loop copy and pause on hover.
- Fluid display type uses `clamp()`; media use fixed aspect-ratio containers to keep layout shift low.
- Semantic landmarks, skip link, visible focus rings, labelled controls, and progress roles are included.
