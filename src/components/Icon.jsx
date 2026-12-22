import {
  SiBootstrap,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithubactions,
  SiGo,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { Globe } from "lucide-react";

// Mapping key dari content/tech-stack.json -> komponen ikon.
const techIconMap = {
  flutter: SiFlutter,
  reactnative: SiReact,
  react: SiReact,
  nextjs: SiNextdotjs,
  vue: SiVuedotjs,
  typescript: SiTypescript,
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  laravel: SiLaravel,
  php: SiPhp,
  go: SiGo,
  node: SiNodedotjs,
  express: SiExpress,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  sqlite: SiSqlite,
  git: SiGit,
  actions: SiGithubactions,
  figma: SiFigma,
  docker: SiDocker,
  vite: SiVite,
  vercel: SiVercel,
};

// Mapping key dari content/socials.json -> komponen ikon.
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
