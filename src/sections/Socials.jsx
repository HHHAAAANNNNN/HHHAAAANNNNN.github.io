import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { SocialIcon } from "../components/Icon";
import Reveal from "../components/Reveal";

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();

  let succeeded = false;
  try {
    succeeded = document.execCommand("copy");
  } catch {
    succeeded = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return succeeded;
}

export default function Socials() {
  const [copyState, setCopyState] = useState("idle");
  const resetTimer = useRef(null);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const handleCopy = async () => {
    let succeeded = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
        succeeded = true;
      } else {
        succeeded = fallbackCopy(profile.email);
      }
    } catch {
      succeeded = fallbackCopy(profile.email);
    }

    setCopyState(succeeded ? "copied" : "failed");

    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), 2400);
  };

  const copyLabel =
    copyState === "copied"
      ? "Tersalin!"
      : copyState === "failed"
        ? "Gagal menyalin"
        : "Salin email";

  const statusMessage =
    copyState === "copied"
      ? "Email berhasil disalin ke clipboard."
      : copyState === "failed"
        ? "Gagal menyalin email. Silakan salin alamat email secara manual."
        : "";

  return (
    <section
      id="socials"
      className="section socials"
      aria-labelledby="socials-title"
    >
      <div className="container">
        <Reveal>
          <div className="socials__panel">
            <div className="socials__decor" aria-hidden="true">
              <span className="socials__ring socials__ring--one" />
              <span className="socials__ring socials__ring--two" />
            </div>

            <div className="socials__content">
              <span className="socials__eyebrow">
                <span aria-hidden="true">05</span> Kontak
              </span>

              <h2 className="socials__title" id="socials-title">
                Punya ide menarik?
                <br />
                <em>Mari bicara.</em>
              </h2>

              <p className="socials__desc">
                Saya terbuka untuk peluang kerja, proyek freelance, atau
                sekadar berdiskusi soal produk dan teknologi. Biasanya saya
                membalas dalam 1–2 hari kerja.
              </p>

              <div className="socials__actions">
                <a
                  className="btn btn--dark btn--lg socials__email"
                  href={`mailto:${profile.email}`}
                >
                  <Mail size={19} aria-hidden="true" />
                  <span>{profile.email}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className={`socials__copy ${
                    copyState === "copied" ? "is-copied" : ""
                  }`}
                  onClick={handleCopy}
                >
                  {copyState === "copied" ? (
                    <Check size={17} aria-hidden="true" />
                  ) : (
                    <Copy size={17} aria-hidden="true" />
                  )}
                  <span>{copyLabel}</span>
                </button>
              </div>

              <span className="sr-only" role="status" aria-live="polite">
                {statusMessage}
              </span>

              <ul className="socials__grid" aria-label="Sosial media">
                {profile.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      className="social-card"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} ${profile.name} — ${social.handle} (tab baru)`}
                    >
                      <span className="social-card__icon" aria-hidden="true">
                        <SocialIcon name={social.icon} size={20} />
                      </span>
                      <span className="social-card__text">
                        <strong>{social.label}</strong>
                        <small>{social.handle}</small>
                      </span>
                      <ArrowUpRight
                        className="social-card__arrow"
                        size={20}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
