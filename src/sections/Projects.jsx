import { useRef, useState } from "react";
import { ArrowUpRight, FolderGit2, Globe } from "lucide-react";
import { liveProjects, repoProjects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const tabs = [
  {
    id: "repos",
    label: "Repo Publik",
    icon: FolderGit2,
    type: "repo",
    projects: repoProjects,
    hint: "Klik kartu untuk membuka repositori di GitHub",
  },
  {
    id: "live",
    label: "Live Site",
    icon: Globe,
    type: "live",
    projects: liveProjects,
    hint: "Klik kartu untuk mengunjungi situs secara langsung",
  },
];

export default function Projects() {
  const [activeId, setActiveId] = useState("repos");
  const tabRefs = useRef({});
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  const handleTabKeyDown = (event) => {
    const supportedKeys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!supportedKeys.includes(event.key)) return;

    event.preventDefault();
    const currentIndex = tabs.findIndex((tab) => tab.id === activeId);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    const nextId = tabs[nextIndex].id;
    setActiveId(nextId);
    tabRefs.current[nextId]?.focus();
  };

  return (
    <section
      id="projects"
      className="section section--dark projects"
      aria-labelledby="projects-title"
    >
      <div className="projects__glow" aria-hidden="true" />

      <div className="container">
        <Reveal>
          <SectionHeading
            id="projects-title"
            tone="dark"
            index="03"
            eyebrow="Projects"
            title="Kode terbuka,"
            accent="karya nyata."
            description="Dua cara untuk melihat hasil kerja saya: telusuri isi repositori publik di GitHub, atau langsung coba situs yang sudah live."
          />
        </Reveal>

        <Reveal className="projects__toolbar" delay={1}>
          <div className="tabs" role="tablist" aria-label="Kategori project">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeId === tab.id;

              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[tab.id] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`tabs__tab ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={handleTabKeyDown}
                >
                  <Icon size={17} strokeWidth={2} aria-hidden="true" />
                  <span>{tab.label}</span>
                  <span className="tabs__count">
                    {String(tab.projects.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="projects__hint">
            <span className="projects__hint-dot" aria-hidden="true" />
            {activeTab.hint}
            <ArrowUpRight size={14} aria-hidden="true" />
          </p>
        </Reveal>

        {tabs.map((tab) => {
          const isActive = activeId === tab.id;

          return (
            <div
              key={tab.id}
              id={`panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.id}`}
              tabIndex={0}
              hidden={!isActive}
              className={`projects__panel projects__panel--${tab.type} ${
                isActive ? "is-active" : ""
              }`}
            >
              {tab.projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  type={tab.type}
                  index={index}
                />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
