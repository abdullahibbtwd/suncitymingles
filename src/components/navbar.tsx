"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { smoothScrollToHash, smoothScrollToTop } from "@/lib/smooth-scroll";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#membership", label: "Membership" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    e.preventDefault();
    closeMenu();
    smoothScrollToHash(hash);
    window.history.pushState(null, "", hash);
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      closeMenu();
      smoothScrollToTop();
      window.history.pushState(null, "", "/");
    } else {
      closeMenu();
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "border-b border-border/70 bg-background/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          : "border-b border-border/20 bg-background/30 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-5 md:h-16 md:px-8 lg:px-10">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={handleHomeClick}
        >
          <div className="relative">
            <div
              className="absolute -inset-0.5 rounded-full bg-primary/25 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />
            <Image
              src="/suncity-logo.png"
              alt="SunCity Mingles 22 Club"
              width={36}
              height={36}
              className="relative size-8 rounded-full object-cover ring-1 ring-border/80 transition-transform duration-300 group-hover:scale-[1.04] md:size-9"
              priority
            />
          </div>
          <div className="hidden flex-col sm:flex">
            <span className="font-logo text-[0.8rem] font-semibold leading-tight tracking-[0.1em] text-text">
              SunCity Mingles
            </span>
            <span className="font-sans text-[9px] font-medium uppercase tracking-[0.35em] text-warm-gray">
              22 Club
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 font-sans md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleHashClick(e, link.href)}
              className="group relative px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-text-secondary transition-colors hover:text-primary"
            >
              {link.label}
              <span
                className="absolute bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-brand-gradient transition-all duration-300 group-hover:w-[calc(100%-2rem)]"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#membership"
            onClick={(e) => handleHashClick(e, "#membership")}
            className="hidden rounded-full bg-brand-gradient px-5 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-background transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_24px_rgba(237,152,41,0.35)] md:inline-flex"
          >
            Join the Club
          </a>

          <button
            type="button"
            className="relative flex size-9 items-center justify-center rounded-full border border-border/80 text-text-secondary transition-colors hover:border-primary/50 hover:text-primary md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ${
                  menuOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-full bg-current transition-all duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ${
                  menuOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden="true"
      />

      <div
        className={`overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-2xl transition-all duration-500 md:hidden ${
          menuOpen ? "max-h-[24rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="flex flex-col gap-1 px-6 py-5"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleHashClick(e, link.href)}
              className="rounded-lg px-3 py-3 font-sans text-sm font-medium uppercase tracking-[0.22em] text-text-secondary transition-colors hover:bg-surface hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#membership"
            onClick={(e) => handleHashClick(e, "#membership")}
            className="mt-3 rounded-full bg-brand-gradient px-6 py-3.5 text-center font-sans text-xs font-medium uppercase tracking-[0.22em] text-background"
          >
            Join the Club
          </a>
        </nav>
      </div>
    </header>
  );
}
