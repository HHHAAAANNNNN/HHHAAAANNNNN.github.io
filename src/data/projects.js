// Jembatan data: daftar project berasal dari `content/projects.json`.
// - repoProjects -> Repo Publik (mengarah ke GitHub)
// - liveProjects -> Live Site (aplikasi / situs yang bisa langsung dicoba)

import projectsData from "../../content/projects.json";
import { assetUrl } from "./assets";

export const repoProjects = projectsData.repoProjects;

export const liveProjects = projectsData.liveProjects.map((project) => ({
  ...project,
  image: assetUrl(project.image),
}));
