// Daftar tech stack, dikelompokkan per kategori.
// `icon` harus cocok dengan key di src/components/Icon.jsx (techIconMap).
// `color` dipakai untuk warna ikon dan aksen kecil pada kartu.

export const techStack = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Antarmuka yang cepat, responsif, dan aksesibel.",
    icon: "layout",
    tint: "#FF6B3D",
    items: [
      { name: "React", icon: "react", note: "Library UI", color: "#149ECA" },
      { name: "Next.js", icon: "nextjs", note: "Framework", color: "#11130F" },
      { name: "TypeScript", icon: "typescript", note: "Bahasa", color: "#3178C6" },
      { name: "Tailwind CSS", icon: "tailwind", note: "Styling", color: "#06B6D4" },
      { name: "Vite", icon: "vite", note: "Build tool", color: "#646CFF" },
      { name: "Framer Motion", icon: "framer", note: "Animasi", color: "#0055FF" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "API yang rapi, aman, dan siap berkembang.",
    icon: "server",
    tint: "#C8F25A",
    items: [
      { name: "Node.js", icon: "node", note: "Runtime", color: "#5FA04E" },
      { name: "Express", icon: "express", note: "Framework", color: "#11130F" },
      { name: "PostgreSQL", icon: "postgresql", note: "Database", color: "#4169E1" },
      { name: "Prisma", icon: "prisma", note: "ORM", color: "#2D3748" },
      { name: "Supabase", icon: "supabase", note: "BaaS", color: "#3ECF8E" },
      { name: "GraphQL", icon: "graphql", note: "Query API", color: "#E10098" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    description: "Alat pendukung untuk kirim karya dengan tenang.",
    icon: "wrench",
    tint: "#9BB8FF",
    items: [
      { name: "Git", icon: "git", note: "Version control", color: "#F05032" },
      { name: "GitHub Actions", icon: "actions", note: "CI/CD", color: "#2088FF" },
      { name: "Docker", icon: "docker", note: "Container", color: "#2496ED" },
      { name: "Figma", icon: "figma", note: "Desain", color: "#F24E1E" },
      { name: "Vitest", icon: "vitest", note: "Testing", color: "#729B1B" },
      { name: "Vercel", icon: "vercel", note: "Deploy", color: "#11130F" },
    ],
  },
];
