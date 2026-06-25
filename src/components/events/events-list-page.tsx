"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ClubEvent } from "@/types/event";
import { Footer } from "@/components/footer";
import { EventCard } from "./event-card";
import { EventsEmptyState } from "./events-empty-state";

const headingVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

type EventsListPageProps = {
  title: string;
  subtitle: string;
  description: string;
  events: ClubEvent[];
  emptyVariant: "past" | "upcoming";
};

export function EventsListPage({
  title,
  subtitle,
  description,
  events,
  emptyVariant,
}: EventsListPageProps) {
  return (
    <>
      <main className="relative min-h-screen overflow-hidden pt-24 pb-16 md:pt-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-[-8%] top-[12%] h-[22rem] w-[22rem] rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute right-[-5%] bottom-[20%] h-px w-[35%] bg-gradient-to-l from-border to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <Link
            href="/#events"
            className="mb-10 inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" />
            Back to Home
          </Link>

          <motion.div
            initial="initial"
            animate="animate"
            className="mb-12 max-w-2xl lg:max-w-none"
          >
            <motion.p
              variants={headingVariants}
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.35em] text-warm-gray"
            >
              {subtitle}
            </motion.p>
            <motion.h1
              variants={headingVariants}
              className="font-heading text-2xl font-semibold leading-tight tracking-wide text-text sm:text-2xl md:text-3xl lg:whitespace-nowrap lg:text-4xl"
            >
              {title}
            </motion.h1>
            <motion.p
              variants={headingVariants}
              className="mt-5 font-sans text-base leading-relaxed text-text-secondary"
            >
              {description}
            </motion.p>
            <motion.p
              variants={headingVariants}
              className="mt-4 font-sans text-xs uppercase tracking-[0.25em] text-warm-gray"
            >
              {events.length} {events.length === 1 ? "Event" : "Events"}
            </motion.p>
          </motion.div>

          {events.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {events.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} />
              ))}
            </div>
          ) : (
            <EventsEmptyState variant={emptyVariant} />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
