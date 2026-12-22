"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { scrollToTop } from "@/lib/smoothScroll";

type LogoLinkProps = {
  ariaLabel: string;
  className?: string;
  children: ReactNode;
};

/** Smooth-scrolls to the top when already on the home page, otherwise goes home. */
export default function LogoLink({ ariaLabel, className, children }: LogoLinkProps) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      event.preventDefault();
      scrollToTop();
    }
  }

  return (
    <Link href="/" aria-label={ariaLabel} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
