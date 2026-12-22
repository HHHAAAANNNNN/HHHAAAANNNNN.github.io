import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a
            className="footer__logo"
            href="#home"
            aria-label={`${profile.name} — kembali ke atas`}
          >
            {profile.logo}
            <span aria-hidden="true">.</span>
          </a>
          <p>
            © {year} {profile.name}. Dirancang &amp; dibangun sendiri dengan
            React + Vite.
          </p>
        </div>

        <div className="footer__side">
          <p className="footer__note">
            <span className="footer__dot" aria-hidden="true" />
            {profile.availability}
          </p>
          <a href="#home" className="footer__top">
            Kembali ke atas
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
