import { ArrowDownRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { profile } from "../data/profile";
import Reveal from "../components/Reveal";

export default function Hero() {
  const { hero } = profile;

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__orb hero__orb--lime" />
        <span className="hero__orb hero__orb--orange" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal>
            <span className="status-pill">
              <span className="status-pill__dot" aria-hidden="true" />
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={1}>
            <h1 className="hero__title" id="hero-title">
              <span className="hero__title-name">
                {hero.greeting}{" "}
                <span className="hero__name">{profile.name}</span>.
              </span>
              <span>{hero.headline}</span>
              <span>
                <em>{hero.accent}</em> {hero.headlineTail}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="hero__desc">{hero.description}</p>
          </Reveal>

          <Reveal className="hero__actions" delay={3}>
            <a className="btn btn--dark btn--lg" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowDownRight size={19} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost btn--lg" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal className="hero__meta" delay={4}>
            <span className="hero__meta-item">
              <MapPin size={16} aria-hidden="true" />
              {profile.location}
            </span>
            <span className="hero__meta-sep" aria-hidden="true" />
            <span className="hero__meta-item">{profile.role}</span>
          </Reveal>
        </div>

        <Reveal className="hero__visual" delay={2}>
          <div className="hero__portrait">
            <div className="hero__portrait-inner">
              <img
                src={profile.avatar}
                alt={profile.avatarAlt}
                width="800"
                height="1000"
                fetchPriority="high"
              />
            </div>

            <div className="hero__rotator" aria-hidden="true">
              <svg className="hero__rotator-text" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="rotator-circle"
                    d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                  />
                </defs>
                <text>
                  <textPath href="#rotator-circle" startOffset="0">
                    OPEN TO WORK ✦ LET&apos;S BUILD ✦
                  </textPath>
                </text>
              </svg>
              <Sparkles size={25} strokeWidth={1.8} />
            </div>

            <div className="hero__sticker" aria-hidden="true">
              <span>{"</>"}</span> clean code · good vibes
            </div>

            <div className="hero__namecard">
              <div className="hero__namecard-text">
                <strong>{profile.name}</strong>
                <span>{profile.role}</span>
              </div>
              <a
                className="hero__namecard-arrow"
                href="#about"
                aria-label={`Kenali ${profile.name} lebih dekat`}
              >
                <ArrowDownRight size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
