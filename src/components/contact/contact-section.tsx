"use client";

import { ContactForm } from "./contact-form";
import { ContactInfo } from "./contact-info";
import { PhoneGraphic } from "./phone-graphic";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-border/40 py-20 md:scroll-mt-24 md:py-28"
    >
      <div id="membership" className="absolute -top-20" aria-hidden="true" />
      <div id="events" className="absolute -top-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute left-[-10%] top-[20%] h-[28rem] w-[28rem] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute right-[-5%] bottom-[10%] h-px w-[40%] bg-gradient-to-l from-border to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <ContactInfo />

          <div className="relative">
            <PhoneGraphic />
            <ContactForm />
          </div>
        </div>

      </div>
         <footer className="relative z-10 border-t border-border/60 px-6 py-6 md:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-[11px] font-medium uppercase tracking-[0.28em] text-warm-gray md:flex-row">
          <p className="font-logo">SunCity Mingles 22 Club</p>
          <p>Brotherhood · Leadership · Legacy</p>
        </div>
      </footer>
    </section>
  );
}
