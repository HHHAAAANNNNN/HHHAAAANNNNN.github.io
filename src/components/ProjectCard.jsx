import { ArrowUpRight, FolderGit2, GitFork, Star } from "lucide-react";

export default function ProjectCard({ project, type = "repo", index = 0 }) {
  const style = { "--i": index };

  if (type === "live") {
    return (
      <article className="live-card" style={style}>
        <a
          className="live-card__link"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} — buka live site di tab baru`}
        >
          <div className="live-card__media">
            <img
              src={project.image}
              alt={project.imageAlt}
              width="800"
              height="500"
              loading="lazy"
              decoding="async"
            />
            <span className="live-card__year">{project.year}</span>
            <span className="live-card__visit" aria-hidden="true">
              Kunjungi situs
              <ArrowUpRight size={15} />
            </span>
          </div>

          <div className="live-card__body">
            <div className="live-card__head">
              <h3>{project.title}</h3>
              <span className="live-card__arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </div>
            <p className="live-card__desc">{project.description}</p>
            <ul className="live-card__tags" aria-label="Teknologi yang digunakan">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </a>
      </article>
    );
  }

  return (
    <article className="repo-card" style={style}>
      <a
        className="repo-card__link"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name} — buka repositori di GitHub (tab baru)`}
      >
        <div className="repo-card__top">
          <span className="repo-card__folder" aria-hidden="true">
            <FolderGit2 size={20} strokeWidth={1.8} />
          </span>
          <span className="repo-card__open" aria-hidden="true">
            <ArrowUpRight size={19} />
          </span>
        </div>

        <h3 className="repo-card__name">{project.name}</h3>
        <p className="repo-card__desc">{project.description}</p>

        {project.topics?.length > 0 ? (
          <ul className="repo-card__topics" aria-label="Topik repositori">
            {project.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        ) : null}

        <div className="repo-card__meta">
          <span className="repo-card__lang">
            <i
              style={{ backgroundColor: project.languageColor }}
              aria-hidden="true"
            />
            {project.language}
          </span>
          <span
            className="repo-card__stat"
            aria-label={`${project.stars} bintang`}
          >
            <Star size={15} aria-hidden="true" />
            {project.stars}
          </span>
          <span
            className="repo-card__stat"
            aria-label={`${project.forks} fork`}
          >
            <GitFork size={15} aria-hidden="true" />
            {project.forks}
          </span>
        </div>
      </a>
    </article>
  );
}
