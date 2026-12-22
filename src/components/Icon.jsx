import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiGraphql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
} from "react-icons/si";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { Globe } from "lucide-react";

// Mapping key dari data/techStack.js -> komponen ikon.
const techIconMap = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  vite: SiVite,
  framer: SiFramer,
  node: SiNodedotjs,
  express: SiExpress,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  supabase: SiSupabase,
  graphql: SiGraphql,
  git: SiGit,
  actions: SiGithubactions,
  docker: SiDocker,
  figma: SiFigma,
  vitest: SiVitest,
  vercel: SiVercel,
};

// Mapping key dari data/profile.js -> komponen ikon.
const socialIconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  x: FaXTwitter,
};

export function TechIcon({ name, ...props }) {
  const Icon = techIconMap[name] ?? Globe;
  return <Icon aria-hidden="true" focusable="false" {...props} />;
}

export function SocialIcon({ name, ...props }) {
  const Icon = socialIconMap[name] ?? Globe;
  return <Icon aria-hidden="true" focusable="false" {...props} />;
}
