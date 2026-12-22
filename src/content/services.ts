import type { Service, Tool } from "../types";

export const services: Service[] = [
  {
    id: "web-design",
    index: "01",
    title: "Web Design",
    description:
      "Editorial, high-contrast interfaces that make the structure of the problem easy to read.",
  },
  {
    id: "app-design",
    index: "02",
    title: "App Design",
    description:
      "Focused mobile flows with clear states, useful defaults, and accessibility built into the system.",
  },
  {
    id: "front-end",
    index: "03",
    title: "Front-End Development",
    description:
      "React and Next.js interfaces that are fast, typed, responsive, and pleasant to maintain.",
  },
  {
    id: "android",
    index: "04",
    title: "Android Development",
    description:
      "Cross-platform Flutter apps connected to real devices, real users, and real constraints.",
  },
  {
    id: "devops",
    index: "05",
    title: "DevOps",
    description:
      "Cloud monitoring, observability, CI/CD troubleshooting, and deployment workflows that stay calm under pressure.",
  },
  {
    id: "cv-ai",
    index: "06",
    title: "CV / AI",
    description:
      "Computer-vision prototypes and AI-assisted tools shaped around a concrete human workflow.",
  },
];

export const tools: Tool[] = [
  {
    id: "figma",
    name: "Figma",
    category: "Design Tool",
    proficiency: 85,
    description: "Interface systems, rapid prototypes, and design handoff with clear tokens.",
  },
  {
    id: "react",
    name: "React JS",
    category: "Front-End Development",
    proficiency: 80,
    description: "Component architecture, state modelling, and accessible interaction patterns.",
  },
  {
    id: "php",
    name: "PHP",
    category: "Full-Stack Development",
    proficiency: 80,
    description: "Laravel applications with role-based access, validation, and maintainable queries.",
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "Android Development",
    proficiency: 85,
    description: "Cross-platform mobile apps with native-feeling motion and offline-friendly flows.",
  },
  {
    id: "cv",
    name: "Computer Vision",
    category: "AI Development",
    proficiency: 75,
    description: "YOLO and CNN pipelines for on-device detection and assistive experiences.",
  },
  {
    id: "tencent-cloud",
    name: "Tencent Cloud",
    category: "DevOps Observability Platform",
    proficiency: 90,
    description: "TCOP dashboards, log service, Kubernetes workloads, and production monitoring.",
  },
];

export const about = {
  kicker: "More About / MY SELF©",
  title: ["Since", "2004."],
  statement:
    "I turn messy problems into calm, reliable software — and I care as much about the deployment as the design.",
  paragraphs: [
    "I am Farhan Nugraha, a software engineering graduate from Telkom University Surabaya. My work sits between product engineering and cloud operations: building the interface, shaping the API, and staying close enough to production to know how it behaves when real traffic arrives.",
    "I have built meeting-room systems for local government, workload analysis tooling for a port operator, a full-stack commerce platform, and an offline AI assistant for low-vision students. Across all of them, the most useful question has stayed the same: what is the smallest reliable system that makes someone's day easier?",
  ],
  facts: [
    { label: "Based in", value: "Jakarta, Indonesia" },
    { label: "Focus", value: "Software Engineering & DevOps" },
    { label: "Education", value: "Telkom University Surabaya" },
    { label: "Currently", value: "Software Engineer at LG Sinar Mas" },
  ],
  image: "/images/brand/portrait.jpg",
  imageAlt: "Farhan Nugraha",
} as const;
