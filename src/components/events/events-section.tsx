"use client";

import { motion, type Variants } from "framer-motion";
import type { ClubEvent } from "@/types/event";
import { EventCard } from "./event-card";
import { EventsEmptyState } from "./events-empty-state";
import { ViewAllButton } from "./view-all-button";

const PREVIEW_COUNT = 4;

const headingVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function SectionBlock({
  title,
  subtitle,
  events,
  emptyVariant,
  viewAllHref,
}: {
  title: string;
  subtitle: string;
  events: ClubEvent[];
  emptyVariant: "past" | "upcoming";
  viewAllHref: string;
}) {
  const previewEvents = events.slice(0, PREVIEW_COUNT);

  return (
    <div className="space-y-8">
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.35em] text-warm-gray">
          {subtitle}
        </p>
        <h3 className="font-heading text-xl font-semibold tracking-wide text-text sm:text-xl md:text-2xl lg:whitespace-nowrap lg:text-3xl">
          {title}
        </h3>
      </div>

      {previewEvents.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {previewEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      ) : (
        <EventsEmptyState variant={emptyVariant} />
      )}

      <ViewAllButton href={viewAllHref} />
    </div>
  );
};

type EventsSectionProps = {
  upcomingEvents: ClubEvent[];
  pastEvents: ClubEvent[];
};

export function EventsSection({
  upcomingEvents,
  pastEvents,
}: EventsSectionProps) {
  return (
    <section
      id="events"
      className="relative scroll-mt-20 overflow-hidden border-t border-border/40 py-20 md:scroll-mt-24 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-[-8%] top-[15%] h-[24rem] w-[24rem] rounded-full bg-primary/4 blur-[100px]" />
        <div className="absolute bottom-[20%] left-[-5%] h-px w-[30%] bg-gradient-to-r from-border to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14 max-w-2xl lg:max-w-none"
        >
          <motion.p
            variants={headingVariants}
            className="mb-4 text-[11px] font-medium uppercase tracking-[0.45em] text-warm-gray"
          >
            Club Events
          </motion.p>
          <motion.h2
            variants={headingVariants}
            className="font-heading text-2xl font-semibold leading-tight tracking-wide text-text sm:text-2xl md:text-3xl lg:whitespace-nowrap lg:text-4xl"
          >
            Gatherings Worth{" "}
            <span className="bg-brand-gradient bg-clip-text text-transparent">
              Remembering
            </span>
          </motion.h2>
          <motion.p
            variants={headingVariants}
            className="mt-5 font-sans text-base leading-relaxed text-text-secondary"
          >
            From exclusive gatherings to brotherhood nights - explore what&apos;s
            ahead and relive moments from the club.
          </motion.p>
        </motion.div>

        <div className="space-y-16 md:space-y-20">
          <SectionBlock
            title="Upcoming Events"
            subtitle="What's Next"
            events={upcomingEvents}
            emptyVariant="upcoming"
            viewAllHref="/events/upcoming"
          />
          <SectionBlock
            title="Past Events"
            subtitle="Our History"
            events={pastEvents}
            emptyVariant="past"
            viewAllHref="/events/past"
          />
        </div>
      </div>
    </section>
  );
}
