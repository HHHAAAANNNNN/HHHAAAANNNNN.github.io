import Link from "next/link";
import Clock from "./Clock";
import LogoLink from "./LogoLink";
import LogoMark from "@/components/ui/LogoMark";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { site } from "@/content/site";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/85 backdrop-blur-md">
      <nav
        aria-label={site.nav.ariaLabel}
        className="container-page grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-4"
      >
        <div className="justify-self-start">
          <Clock className="section-label whitespace-nowrap" />
        </div>

        <LogoLink
          ariaLabel={site.nav.homeAria}
          className="group inline-flex h-11 w-11 items-center justify-center text-white transition-transform duration-300 ease-out hover:rotate-90"
        >
          <LogoMark className="h-6 w-6" />
        </LogoLink>

        <div className="justify-self-end">
          <Link
            href={site.nav.contactHref}
            className="btn-pill btn-pill--compact sm:px-6 sm:py-3"
          >
            {site.nav.cta}
          </Link>
        </div>
      </nav>
      <ScrollProgress />
    </header>
  );
}
