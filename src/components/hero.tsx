"use client";

import { smoothScrollToHash } from "@/lib/smooth-scroll";

export function Hero() {
  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    e.preventDefault();
    smoothScrollToHash(hash);
    window.history.pushState(null, "", hash);
  };

  return (
    <section id="about" className="relative flex min-h-screen scroll-mt-20 flex-col overflow-hidden md:scroll-mt-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[38%] h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/6 blur-[100px]" />
        <div className="absolute right-[-10%] top-0 h-px w-[45%] bg-gradient-to-l from-border to-transparent" />
        <div className="absolute bottom-[18%] left-[-5%] h-px w-[35%] bg-gradient-to-r from-border to-transparent" />
      </div>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-20 pt-24 text-center md:px-12 md:pt-28">
        <p className="mb-10 text-[11px] font-medium uppercase tracking-[0.45em] text-warm-gray animate-fade-up">
          Brotherhood. Leadership. Legacy.
        </p>

        <h1 className="font-heading text-[clamp(3rem,9vw,6.25rem)] font-semibold uppercase leading-[0.95] tracking-[0.04em] animate-fade-up [animation-delay:100ms]">
          <span className="block bg-brand-gradient bg-clip-text text-transparent">
            Suncity
          </span>
          <span className="mt-2 block text-text">Mingles 22</span>
          <span className="mt-1 block text-text-secondary">Club</span>
        </h1>

        <div className="my-10 flex items-center gap-4 animate-fade-up [animation-delay:200ms]">
          <span className="h-px w-12 bg-border" />
          <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-light-brown">
            Est. 22
          </span>
          <span className="h-px w-12 bg-border" />
        </div>

        <p className="max-w-lg text-base font-normal leading-relaxed text-text-secondary md:text-lg animate-fade-up [animation-delay:300ms]">
          A private circle for men of character, where refined leisure,
          lasting brotherhood, and quiet excellence converge.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row animate-fade-up [animation-delay:400ms]">
          <a
            href="#membership"
            onClick={(e) => handleHashClick(e, "#membership")}
            className="min-w-[200px] rounded-full bg-brand-gradient px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-background transition-opacity hover:opacity-90"
          >
            Request Membership
          </a>
          <a
            href="#contact"
            onClick={(e) => handleHashClick(e, "#contact")}
            className="min-w-[200px] rounded-full border border-border px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-text transition-colors hover:border-primary hover:text-primary"
          >
            Discover More
          </a>
        </div>
      </main>
    </section>
  );
}
