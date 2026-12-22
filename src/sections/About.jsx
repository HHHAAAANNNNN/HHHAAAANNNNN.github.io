import { Quote } from "lucide-react";
import { profile } from "../data/profile";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  const { about } = profile;

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="about-title"
            index="01"
            eyebrow="Tentang saya"
            title={about.title}
            accent={about.accent}
            description={about.lead}
          />
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__quote-card" delay={1}>
            <Quote
              className="about__quote-icon"
              size={42}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <blockquote className="about__quote">
              &ldquo;{about.quote}&rdquo;
            </blockquote>
            <div className="about__quote-foot">
              <span className="about__quote-line" aria-hidden="true" />
              <cite>
                {profile.name} — {profile.role}
              </cite>
            </div>
          </Reveal>

          <Reveal className="about__body" delay={2}>
            <div className="about__paragraphs">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="about__principles" aria-label="Prinsip kerja">
              {about.principles.map((principle, index) => (
                <li key={principle} className="about__principle">
                  <span className="about__principle-num">
                    0{index + 1}
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="about__facts" delay={1}>
          {about.facts.map((fact) => (
            <div className="about__fact" key={fact.label}>
              <span className="about__fact-label">{fact.label}</span>
              <span className="about__fact-value">{fact.value}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
