import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Menu,
  MousePointer2,
  MousePointer2Off,
  X,
} from "lucide-react";
import { profile } from "../data/profile";
import { startSmoothScroll, stopSmoothScroll } from "../lib/smoothScroll";

const navItems = [
  { id: "about", label: "Tentang", href: "#about" },
  { id: "experience", label: "Pengalaman", href: "#experience" },
  { id: "tech", label: "Tech Stack", href: "#tech" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "socials", label: "Kontak", href: "#socials" },
];

export default function Navbar({ cursorEnabled = true, onToggleCursor }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const headerRef = useRef(null);

  // Efek latar navbar + indikator progres scroll saat halaman digulir.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      headerRef.current?.style.setProperty(
        "--scroll-progress",
        progress.toFixed(4),
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll-spy: tandai link sesuai section yang sedang terlihat.
  useEffect(() => {
    const ids = ["home", ...navItems.map((item) => item.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Kunci scroll + tutup menu dengan Escape saat menu mobile terbuka.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 901px)");
    const onViewportChange = (event) => {
      if (event.matches) setOpen(false);
    };

    document.body.style.overflow = "hidden";
    stopSmoothScroll();
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      startSmoothScroll();
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, [open]);

  const closeMenu = () => {
    startSmoothScroll();
    setOpen(false);
  };
  const cursorLabel = cursorEnabled
    ? "Matikan kursor kustom"
    : "Aktifkan kursor kustom";

  return (
    <header
      ref={headerRef}
      className={`navbar ${scrolled ? "is-scrolled" : ""} ${
        open ? "is-open" : ""
      }`}
    >
      <span className="navbar__progress" aria-hidden="true" />

      <div className="container navbar__inner">
        <a
          className="navbar__logo"
          href="#home"
          onClick={closeMenu}
          aria-label={`${profile.name} — kembali ke bagian awal`}
        >
          {profile.logo}
          <span aria-hidden="true">.</span>
        </a>

        <nav className="navbar__nav" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`navbar__link ${isActive ? "is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className={`cursor-toggle ${cursorEnabled ? "is-on" : ""}`}
            aria-pressed={cursorEnabled}
            aria-label={cursorLabel}
            title={cursorLabel}
            onClick={onToggleCursor}
          >
            {cursorEnabled ? (
              <MousePointer2 size={17} strokeWidth={2} aria-hidden="true" />
            ) : (
              <MousePointer2Off size={17} strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <a className="btn btn--dark btn--sm navbar__cta" href="#socials">
            Mari ngobrol
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`navbar__mobile ${open ? "is-open" : ""}`}
        hidden={!open}
      >
        <nav className="navbar__mobile-nav" aria-label="Navigasi mobile">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={item.href}
              onClick={closeMenu}
              className={`navbar__mobile-link ${
                active === item.id ? "is-active" : ""
              }`}
            >
              <span className="navbar__mobile-index" aria-hidden="true">
                0{index + 1}
              </span>
              <span>{item.label}</span>
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="navbar__mobile-foot">
          <p>Punya ide atau ingin sekadar menyapa?</p>
          <a
            className="btn btn--dark"
            href={`mailto:${profile.email}`}
            onClick={closeMenu}
          >
            <Mail size={17} aria-hidden="true" />
            {profile.email}
          </a>
        </div>
      </div>
    </header>
  );
}
