import { useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  FolderGit2,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";
import { experience } from "../data/experience";
import { assetUrl } from "../data/assets";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const typeMap = {
  work: { label: "Pekerjaan", icon: Briefcase },
  education: { label: "Pendidikan", icon: GraduationCap },
  project: { label: "Proyek", icon: FolderGit2 },
  organization: { label: "Organisasi", icon: Users },
};

export default function Experience() {
  const { eyebrow, title, accent, description, items } = experience;
  const lastIndex = items.length - 1;
  const [openIds, setOpenIds] = useState(() => new Set());

  const toggleItem = (id) => {
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            id="experience-title"
            index="02"
            eyebrow={eyebrow}
            title={title}
            accent={accent}
            description={description}
          />
        </Reveal>

        <ol
          className="timeline"
          aria-label="Linimasa pengalaman, dari yang terlama di bawah ke yang terbaru di atas"
        >
          {items.map((item, index) => {
            const meta = typeMap[item.type] ?? typeMap.work;
            const TypeIcon = meta.icon;
            const isCurrent = Boolean(item.current);
            const isOpen = openIds.has(item.id);
            const detailsId = `experience-details-${item.id}`;
            const mediaHref = item.imageUrl || item.organizationUrl;
            const highlightsCount = Array.isArray(item.highlights)
              ? item.highlights.length
              : 0;

            return (
              <li
                key={item.id}
                className={`timeline__item ${isCurrent ? "is-current" : ""} ${
                  isOpen ? "is-open" : ""
                }`}
              >
                <div className="timeline__meta">
                  <span className="timeline__period">{item.period}</span>
                  {item.location ? (
                    <span className="timeline__place">
                      <MapPin size={13} aria-hidden="true" />
                      {item.location}
                    </span>
                  ) : null}
                </div>

                <div className="timeline__marker" aria-hidden="true">
                  <span className="timeline__dot" />
                </div>

                <Reveal className="timeline__reveal" delay={lastIndex - index}>
                  <article className="timeline__card">
                    <div className="timeline__card-top">
                      <div className="timeline__company">
                        {item.logo ? (
                          <a
                            className="timeline__logo"
                            href={item.organizationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Kunjungi halaman LinkedIn ${item.organization} (tab baru)`}
                          >
                            <img
                              src={assetUrl(item.logo)}
                              alt=""
                              width="48"
                              height="48"
                              loading="lazy"
                            />
                          </a>
                        ) : null}

                        <span className="timeline__type">
                          <TypeIcon
                            size={15}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          {meta.label}
                        </span>
                      </div>

                      {isCurrent ? (
                        <span className="timeline__badge">
                          <span
                            className="timeline__badge-dot"
                            aria-hidden="true"
                          />
                          Sekarang
                        </span>
                      ) : null}
                    </div>

                    <h3 className="timeline__role">{item.role}</h3>
                    <p className="timeline__org">
                      {item.organizationUrl ? (
                        <a
                          className="timeline__org-link"
                          href={item.organizationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.organization}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ) : (
                        item.organization
                      )}
                      {item.employmentType ? (
                        <span className="timeline__employment">
                          {" "}
                          · {item.employmentType}
                        </span>
                      ) : null}
                    </p>

                    {item.summary ? (
                      <p
                        className={`timeline__summary ${
                          isOpen ? "" : "is-clamped"
                        }`}
                      >
                        {item.summary}
                      </p>
                    ) : null}

                    <div className="timeline__actions">
                      <button
                        type="button"
                        className="timeline__toggle"
                        aria-expanded={isOpen}
                        aria-controls={detailsId}
                        aria-label={
                          isOpen
                            ? `Tutup detail ${item.role}`
                            : `Baca selengkapnya tentang ${item.role}`
                        }
                        onClick={() => toggleItem(item.id)}
                      >
                        <span>{isOpen ? "Tutup" : "Baca selengkapnya"}</span>
                        <ChevronDown size={15} aria-hidden="true" />
                      </button>

                      {item.url ? (
                        <a
                          className="timeline__link"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.linkLabel ?? "Lihat proyek"} — ${item.organization} (tab baru)`}
                        >
                          {item.linkLabel ?? "Lihat proyek"}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>

                    <div
                      id={detailsId}
                      className={`timeline__details ${isOpen ? "is-open" : ""}`}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="timeline__details-inner">
                        {highlightsCount > 0 ? (
                          <ul className="timeline__highlights">
                            {item.highlights.map((highlight, highlightIndex) => (
                              <li
                                key={highlight}
                                style={{ "--i": highlightIndex }}
                              >
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        {item.image && mediaHref ? (
                          <figure
                            className="timeline__media"
                            style={{ "--i": highlightsCount }}
                          >
                            <a
                              className="timeline__media-link"
                              href={mediaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Lihat ${
                                item.imageCaption ?? "dokumentasi"
                              } (tab baru)`}
                            >
                              <img
                                src={assetUrl(item.image)}
                                alt={item.imageAlt ?? ""}
                                loading="lazy"
                              />
                              <span className="timeline__media-open">
                                <ArrowUpRight size={17} aria-hidden="true" />
                              </span>
                            </a>
                            {item.imageCaption ? (
                              <figcaption>{item.imageCaption}</figcaption>
                            ) : null}
                          </figure>
                        ) : null}

                        {item.tags?.length ? (
                          <ul
                            className="timeline__tags"
                            aria-label="Teknologi dan skill"
                          >
                            {item.tags.map((tag, tagIndex) => (
                              <li
                                key={tag}
                                style={{ "--i": tagIndex }}
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
