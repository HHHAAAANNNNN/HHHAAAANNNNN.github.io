# Porto — Farhan Nugraha

Dark editorial personal portfolio built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion, iconoir-react, and self-hosted Clash Display.

## Routes

| Route | Description |
|---|---|
| `/` | Long-scroll portfolio: hero, approach carousel, clients marquee, selected work, about, services, quote gallery, experience, image marquee, tools, CTA |
| `/work` | Index of all six case studies |
| `/work/[slug]` | Six statically generated case studies with problem → experience → solution → conclusion blocks, project meta, next-work cards, CTA |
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

The contact form needs no service or API key: on submit it opens the visitor's email app with a pre-filled draft addressed to the email in `src/content/site.ts`.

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

All dynamic lists and editable content live in typed JSON files under `src/content/data/`, re-exported with TypeScript types by thin modules under `src/content/`. Components read from these modules and do not hardcode strings.

| JSON file | Re-exported by | Contains |
|---|---|---|
| `src/content/data/site.json` | `src/content/site.ts` | Name, role, location, contact details, resume PDF & preview sheets, social links, GitHub URL |
| `src/content/data/approach.json` | `src/content/approach.ts` | Three-phase approach content |
| `src/content/data/clients.json` | `src/content/clients.ts` | Client marquee list |
| `src/content/data/works.json` | `src/content/works.ts` | Six case studies: slug, meta, summary, cover, body blocks, tags |
| `src/content/data/experience.json` | `src/content/experience.ts` | Six experience timeline entries |
| `src/content/data/services.json` | `src/content/services.ts` | Six services and about copy |
| `src/content/data/tools.json` | `src/content/tools.ts` | Six tools with proficiency |
| `src/content/data/story.json` | `src/content/story.ts` | Quote, gallery collage, image marquee items |

Static UI copy lives in `src/content/home.ts`, `src/content/contact.ts`, and `workIndex` inside `src/content/works.ts`.

### Adding or editing a case study

1. Add/edit an entry in `src/content/data/works.json`. Body blocks render in order (`prose` / `image`).
2. Put cover and body images in `public/images/works/` and reference them with absolute paths (e.g. `/images/works/my-project-cover.jpg`).
3. The homepage grid, `/work` index, static params, metadata, and "More Works" navigation update automatically.

Case-study cover ratio is `960 / 459`. Current work covers and diagrams are placeholder editorial SVGs; replace them with real project screenshots/photos when available. Placeholder images can use any format supported by `next/image` (`svg`, `jpg`, `png`, `webp`, `avif`).

### Replacing assets

- `public/images/brand/avatar.jpg`, `portrait.jpg` — profile photos.
- `public/images/editorial/` — about/quote/marquee photos; `note-*.svg` are typographic placeholder tiles.
- `public/images/works/` — covers, process maps, outcomes, and project photos.
- `public/fonts/` — Clash Display woff2 (weights 400/500/600/700), self-hosted through `next/font/local`.
- `public/resume.pdf` — downloadable resume file referenced by `resumeUrl` in `src/content/data/site.json`, paired with sheet preview images in `public/images/resume/page-*.png`.

### Contact form (no backend)

The form validates required Name/Email/Message fields (HTML5), includes a hidden `_gotcha` honeypot, and on submit builds a `mailto:` draft (subject + body with name, email, and message) addressed to `site.email`, then opens the visitor's default email app. A confirmation panel appears with the draft link, a direct email link, and an "Edit Message" reset. Because the static site has no server, delivery happens from the visitor's own email client — no third-party form service is used.

To change the destination inbox, update `site.email` in `src/content/site.ts`.

## Deployment (GitHub Pages)

`next.config.ts` uses `output: "export"` and `images.unoptimized: true`, producing a static site in `out/`. The workflow in `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on pushes to `main`.

- In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
- For a project site (`https://<user>.github.io/<repo>/`), the workflow automatically sets `NEXT_PUBLIC_BASE_PATH=/<repo>`.
- Add `NEXT_PUBLIC_SITE_URL` as a repository **variable** if you want absolute Open Graph URLs to use a specific origin (defaults to `https://hhhaaaannnnn.github.io`).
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
  content/     typed content modules
  lib/         asset(), cn()
  types/       shared content types
public/
  fonts/, images/, favicon.*, .nojekyll
```

## Motion & accessibility notes

- Framer Motion reveals and the approach carousel respect `prefers-reduced-motion`; CSS disables marquee animation and smooth scrolling under reduced motion.
- Marquees duplicate their list with `aria-hidden="true"` on the loop copy and pause on hover.
- Fluid display type uses `clamp()`; media use fixed aspect-ratio containers to keep layout shift low.
- Semantic landmarks, skip link, visible focus rings, labelled controls, and progress roles are included.
