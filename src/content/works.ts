import type { CaseBlock, Work } from "../types";

type BodyInput = {
  problem: string;
  experience: string;
  solution: string;
  conclusion: string;
  processImage: { src: string; alt: string; caption: string };
  productImage: { src: string; alt: string; caption: string };
  outcomeImage: { src: string; alt: string; caption: string };
};

function makeBody(input: BodyInput): CaseBlock[] {
  return [
    { type: "prose", heading: "Defining the Problem", text: input.problem },
    { type: "prose", heading: "Designing the Experience", text: input.experience },
    { type: "image", ...input.processImage },
    { type: "prose", heading: "Refining the Solution", text: input.solution },
    { type: "image", ...input.productImage },
    { type: "prose", heading: "CONCLUSION", text: input.conclusion },
    { type: "image", ...input.outcomeImage },
  ];
}

export const works: Work[] = [
  {
    slug: "yolo-v4-plothole-detection",
    title:
      "YOLOv4-model Plothole Detection Mobile App for Visually Impaired People",
    category: "MOBILE & APP DESIGN",
    date: "November 2025",
    year: "2025",
    client: "Telkom University — Capstone",
    duration: "4 Weeks",
    summary:
      "An offline-first mobile assistant that helps low-vision students recognise road hazards and move through campus with more confidence.",
    cover: "/images/works/yolo-v4-plothole-detection-cover.svg",
    coverAlt: "Dark editorial cover for the YOLOv4 plothole detection mobile app",
    body: makeBody({
      problem:
        "Low-vision students navigate unfamiliar streets and campus paths with very little real-time information about surface hazards. Visual signage does not help when the obstacle is below knee level and the warning arrives too late. The project needed to turn a camera feed into timely, non-visual guidance without depending on a stable network connection.",
      experience:
        "We worked with low-vision users and campus guides to understand how they already move through space. The interface was redesigned around sound and short spoken cues rather than visual alerts, while the detection loop was tuned to run locally on modest mobile hardware so a dropped signal never becomes a dropped warning.",
      solution:
        "The app runs a YOLOv4 detector on the camera stream, filters results for nearby potholes, and pairs each confirmed hazard with a clear audio cue. Controls are large, contrast-rich, and compatible with screen readers. The experience stays intentionally quiet until there is something worth saying.",
      conclusion:
        "Accessibility is not a final polish pass; it shapes the architecture. Designing the voice layer and the model latency together made the app useful in the moment, not just impressive in a demo.",
      processImage: {
        src: "/images/works/yolo-v4-plothole-detection-map.svg",
        alt: "System map showing camera feed, YOLOv4 model, voice alert, and safe route",
        caption: "From camera input to a single spoken cue.",
      },
      productImage: {
        src: "/images/editorial/field-demo.jpg",
        alt: "AI TunaNetra field demonstration preview",
        caption: "Testing the assistive flow with students and teachers.",
      },
      outcomeImage: {
        src: "/images/works/yolo-v4-plothole-detection-outcome.svg",
        alt: "Outcome card reading on-device guidance for low vision",
        caption: "On-device guidance, built for low-vision users.",
      },
    }),
    tags: ["Flutter", "YOLOv4", "Computer Vision", "Accessibility", "Offline-first"],
    featured: true,
  },
  {
    slug: "kominfo-meeting-room",
    title: "KOMINFO Meeting Room Reservation System",
    category: "WEB & APP DESIGN",
    date: "October 2025",
    year: "2025",
    client: "Diskominfo Probolinggo",
    duration: "4 Months",
    summary:
      "A centralised room-booking platform that replaced manual scheduling, prevented double bookings, and made facility verification traceable.",
    cover: "/images/works/kominfo-meeting-room-cover.svg",
    coverAlt: "Dark editorial cover for the Kominfo meeting room reservation system",
    body: makeBody({
      problem:
        "Meeting rooms were managed through paper logs and chat messages. Double bookings were discovered only when two teams arrived at the same door, and facility teams had no reliable audit trail for who used which room and when. The system had to make availability obvious to staff and verifiable by administrators.",
      experience:
        "I mapped the booking journey with government staff, then translated the manual rules into a small set of states: requested, approved, checked-in, completed, and released. The interface uses a calendar as the primary navigation, keeps the next action close to the booking, and exposes role-based controls only when they are relevant.",
      solution:
        "The Laravel and MySQL backend adds smart validation to reject overlapping slots before they are written. Email OTP handles sign-in, RBAC separates employees, room owners, and administrators, and QR-based check-in closes the loop between a reservation and actual room use. Bootstrap 5 keeps the interface fast on the office network.",
      conclusion:
        "The most useful part of the system is not the calendar; it is the confidence that a confirmed booking will still be there when the meeting starts. Automating the rules removed the daily coordination tax on the IT team.",
      processImage: {
        src: "/images/works/kominfo-meeting-room-map.svg",
        alt: "System map for the meeting room reservation flow",
        caption: "Request, smart validation, RBAC, and QR check-in.",
      },
      productImage: {
        src: "/images/works/kominfo-meeting-room-photo.jpg",
        alt: "Kominfo internship project presentation",
        caption: "Presenting the reservation workflow to the Diskominfo team.",
      },
      outcomeImage: {
        src: "/images/works/kominfo-meeting-room-outcome.svg",
        alt: "Outcome card reading zero double bookings",
        caption: "One source of truth for every room.",
      },
    }),
    tags: ["Laravel", "MySQL", "Bootstrap 5", "RBAC", "QR Check-in", "SDLC"],
    featured: true,
  },
  {
    slug: "pelindo-workload-priority-time",
    title: "PELINDO Workload Priority Time Calculation System",
    category: "WEBSITE DESIGN",
    date: "March 2026",
    year: "2026",
    client: "PT Pelabuhan Indonesia (Persero)",
    duration: "3 Months",
    summary:
      "A workload-analysis tool that turns a complex priority-time formula into a transparent, verifiable view of team capacity.",
    cover: "/images/works/pelindo-workload-priority-time-cover.svg",
    coverAlt: "Dark editorial cover for the Pelindo workload priority time system",
    body: makeBody({
      problem:
        "Workload decisions were being made from spreadsheets with hand-copied formulas. Different sheets produced different answers for the same team, and nobody could easily explain why a task rose to the top of the priority list. HR and operations needed one calculation path that was accurate, inspectable, and quick to review.",
      experience:
        "I started by validating the Workload Priority Time logic against sample cases with the HR team. Each input was given a visible role in the result, so reviewers could follow the calculation instead of trusting a black box. The interface was kept close to the spreadsheets people already knew, with clearer grouping and fewer opportunities for copy errors.",
      solution:
        "The web tool implements the WPT formula in Google Apps Script and a structured front end, with validation checks at input and summary levels. Tables highlight outliers, totals stay consistent across views, and the calculation can be checked directly against expected results before it is used for planning.",
      conclusion:
        "When a formula becomes visible, it stops being a private spreadsheet trick and becomes a shared decision tool. The project delivered a faster review loop and a much clearer conversation about capacity.",
      processImage: {
        src: "/images/works/pelindo-workload-priority-time-map.svg",
        alt: "System map for workload inputs, WPT formula, validation, and HR review",
        caption: "Every calculated priority can be traced back to its inputs.",
      },
      productImage: {
        src: "/images/works/pelindo-workload-photo.jpg",
        alt: "Preview of the Pelindo workload analysis interface",
        caption: "Workload analysis built around transparent calculations.",
      },
      outcomeImage: {
        src: "/images/works/pelindo-workload-priority-time-outcome.svg",
        alt: "Outcome card reading clearer capacity decisions",
        caption: "From spreadsheet copies to explainable capacity.",
      },
    }),
    tags: ["Google Apps Script", "Data Validation", "Workload Analysis", "UI Design"],
    featured: true,
  },
  {
    slug: "go-commerce",
    title: "GO-Commerce E-Commerce Platform",
    category: "WEBSITE DESIGN",
    date: "January 2026",
    year: "2026",
    client: "Independent Product",
    duration: "6 Weeks",
    summary:
      "A full-stack commerce platform with a Go REST API and a Next.js storefront, covering everything from catalog browsing to checkout and administration.",
    livePreview: "https://go-commerce.web.id",
    cover: "/images/works/go-commerce-cover.svg",
    coverAlt: "Dark editorial cover for the Go-Commerce e-commerce platform",
    body: makeBody({
      problem:
        "Small online sellers often stitch together a storefront, chat-based orders, spreadsheets for stock, and manual bank-transfer confirmations. The project set out to build a complete reference commerce flow in one product: catalog, cart, vouchers, checkout, reviews, and an admin dashboard that stays consistent under real use.",
      experience:
        "The work began with the data model rather than the landing page. Products, variants, vouchers, orders, and inventory needed clean relationships before any screen could be trusted. On the front end, the shop was designed around a short path from discovery to cart, with product cards that carry price and stock information at a glance.",
      solution:
        "The backend exposes a typed REST API written in Go with a clean architecture split: handlers, services, repositories, and database migrations. The storefront uses Next.js, TypeScript, and Tailwind CSS. Authentication, cart persistence, voucher rules, and order status transitions are handled server-side so the UI never becomes the source of truth.",
      conclusion:
        "Building both ends made the contract between frontend and backend impossible to hand-wave. The result is a storefront that feels light to use and a codebase that is straightforward to extend with new payment or shipping steps.",
      processImage: {
        src: "/images/works/go-commerce-map.svg",
        alt: "System map showing catalog, cart, checkout, and admin",
        caption: "Catalog, cart, checkout, and administration in one flow.",
      },
      productImage: {
        src: "/images/works/go-commerce-cover.svg",
        alt: "Go-Commerce storefront cover art",
        caption: "A compact storefront backed by a typed API.",
      },
      outcomeImage: {
        src: "/images/works/go-commerce-outcome.svg",
        alt: "Outcome card reading full-stack by design end to end",
        caption: "Full-stack by design, end to end.",
      },
    }),
    tags: ["Go", "REST API", "Next.js", "TypeScript", "Tailwind CSS", "MySQL"],
    featured: true,
  },
  {
    slug: "nourish-hub",
    title: "NOURISH-HUB Zero-Waste Food Ecosystem Platform",
    category: "WEBSITE DESIGN",
    date: "October 2025",
    year: "2025",
    client: "Lingkar Pangan — ASEAN Impact Challenge",
    duration: "5 Weeks",
    summary:
      "A community platform that helps surplus food move quickly from donors to the people who need it, with less waste and more visibility.",
    cover: "/images/works/nourish-hub-cover.svg",
    coverAlt: "Dark editorial cover for the NOURISH-HUB zero-waste food platform",
    body: makeBody({
      problem:
        "Surplus food often expires while coordinators are still comparing spreadsheets, chat messages, and pickup schedules. Community organisers needed a single place to log available food, match it with nearby recipients, and keep a record of what was rescued and shared.",
      experience:
        "The platform was designed around the urgency of the item, not the complexity of the database. Intake captures quantity, freshness window, and pickup constraints in plain language. The dashboard then groups actions by what needs attention next: pickups waiting for a volunteer, deliveries due soon, and items that must be redistributed now.",
      solution:
        "A Vue 3 and Vite dashboard uses Pinia for predictable state and Chart.js to make impact visible without turning the workspace into an analytics maze. Each food listing carries a clear status from intake to handover, while simple summaries show how much was rescued and where it went.",
      conclusion:
        "Nourish Hub was selected as Runner-Up at the ASEAN Impact Challenge 2025. More importantly, the design keeps the human handoff at the centre: every screen should help a volunteer make one good decision faster.",
      processImage: {
        src: "/images/works/nourish-hub-map.svg",
        alt: "System map for surplus intake, pickup route, community share, and impact log",
        caption: "A short loop from surplus food to a shared meal.",
      },
      productImage: {
        src: "/images/works/nourish-hub-photo.jpg",
        alt: "Preview of the NOURISH-HUB dashboard",
        caption: "A community dashboard for food rescue operations.",
      },
      outcomeImage: {
        src: "/images/works/nourish-hub-outcome.svg",
        alt: "Outcome card reading good food keeps moving",
        caption: "Good food keeps moving.",
      },
    }),
    tags: ["Vue 3", "Vite", "Pinia", "Chart.js", "Social Innovation"],
    featured: true,
  },
  {
    slug: "whatsapp-financial-tracker",
    title: "Whatsapp Financial Tracker bot",
    category: "SYSTEM DESIGN",
    date: "August 2025",
    year: "2025",
    client: "Independent Project",
    duration: "3 Weeks",
    summary:
      "A conversational finance tracker that turns short WhatsApp messages into a searchable ledger, weekly summaries, and calmer money habits.",
    cover: "/images/works/whatsapp-financial-tracker-cover.svg",
    coverAlt: "Dark editorial cover for the WhatsApp financial tracker bot",
    body: makeBody({
      problem:
        "Budgeting apps ask people to change their habits before they get any value. Most spending already gets discussed in chat. The challenge was to capture a transaction in a few natural words and return a reliable record, without building a chatbot that guesses its way through ambiguity.",
      experience:
        "The design started with message examples: a quick lunch, a split bill, a recurring subscription. Each message needed a predictable path from free text to amount, category, account, and note. When the bot is unsure, it asks one focused follow-up question instead of silently inventing a category.",
      solution:
        "The system separates message handling, intent parsing, and ledger storage. Every confirmed entry is stored as a structured record, corrections are appended rather than overwritten, and weekly recaps are generated from the same ledger the user can query. The conversation layer stays intentionally small and replaceable.",
      conclusion:
        "The bot works because it does not try to become a full finance dashboard inside a chat window. Recording a transaction takes seconds, and the structured ledger makes it easy to understand where the month actually went.",
      processImage: {
        src: "/images/works/whatsapp-financial-tracker-map.svg",
        alt: "System map showing chat entry, intent parser, ledger, and weekly recap",
        caption: "Free-text message in, structured ledger entry out.",
      },
      productImage: {
        src: "/images/works/whatsapp-financial-tracker-cover.svg",
        alt: "WhatsApp financial tracker cover art",
        caption: "A tiny conversational interface over a clear ledger.",
      },
      outcomeImage: {
        src: "/images/works/whatsapp-financial-tracker-outcome.svg",
        alt: "Outcome card reading money tracked in plain chat",
        caption: "Money tracked in plain chat.",
      },
    }),
    tags: ["System Design", "Chatbot", "NLP", "Ledger", "Node.js"],
    featured: true,
  },
];

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export function getNextWorks(slug: string, count = 2): Work[] {
  const index = works.findIndex((work) => work.slug === slug);
  if (index === -1) return works.slice(0, count);
  return Array.from({ length: count }, (_, offset) => {
    return works[(index + offset + 1) % works.length];
  });
}

export const workIndex = {
  number: "02",
  label: "Portfolio 2026",
  tagline: "All Case Studies",
  titleLines: ["Selected", "work."],
  description:
    "Six selected builds across mobile, web, and systems design — each one shaped from a real operational constraint and carried through to a working release.",
  moreWorksLabel: "More Works",
  moreWorksItems: ["More Works", "Case Studies", "Selected 2026", "Built to Ship"],
  livePreviewLabel: "Live Preview",
  datePrefix: "Published",
  metaLabels: {
    year: "Year",
    client: "Client",
    category: "Category",
    duration: "Product Duration",
  },
  tagsLabel: "Stack & Focus",
  coverCaption: "Selected work / 2026",
  metaAriaLabel: "Project details",
  notFoundTitle: "Work Not Found",
} as const;

export const workCategories = Array.from(
  new Set(works.map((work) => work.category)),
);

