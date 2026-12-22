import { Layers, Server, Wrench } from "lucide-react";
import { techStack } from "../data/techStack";
import { TechIcon } from "../components/Icon";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const categoryIcons = {
  layout: Layers,
  server: Server,
  wrench: Wrench,
};

export default function TechStack() {
  return (
    <section id="tech" className="section tech" aria-labelledby="tech-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="tech-title"
            index="03"
            eyebrow="Tech stack"
            title="Perangkat yang saya pakai"
            accent="setiap hari."
            description="Bukan sekadar daftar logo — ini kombinasi tools yang nyaman saya gunakan untuk mengubah ide menjadi produk yang siap dipakai."
          />
        </Reveal>

        <div className="tech__grid">
          {techStack.map((group, groupIndex) => {
            const CategoryIcon = categoryIcons[group.icon] ?? Layers;

            return (
              <Reveal
                key={group.id}
                className="tech__cell"
                delay={groupIndex + 1}
              >
                <article
                  className={`tech-card tech-card--${group.id}`}
                  style={{ "--tint": group.tint }}
                >
                  <div className="tech-card__head">
                    <span className="tech-card__icon" aria-hidden="true">
                      <CategoryIcon size={22} strokeWidth={2} />
                    </span>
                    <span className="tech-card__count">
                      {String(group.items.length).padStart(2, "0")} tools
                    </span>
                  </div>

                  <h3 className="tech-card__title">{group.title}</h3>
                  <p className="tech-card__desc">{group.description}</p>

                  <ul className="tech-card__list">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="tech-item"
                        style={{ "--brand": item.color }}
                      >
                        <span className="tech-item__icon" aria-hidden="true">
                          <TechIcon name={item.icon} size={21} />
                        </span>
                        <span className="tech-item__name">{item.name}</span>
                        <span className="tech-item__note">{item.note}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
