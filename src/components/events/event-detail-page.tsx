"use client";

import { motion, type Variants } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ClubEvent } from "@/types/event";
import { Footer } from "@/components/footer";

const headingVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function formatEventDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

type EventDetailPageProps = {
  event: ClubEvent;
};

export function EventDetailPage({ event }: EventDetailPageProps) {
  const isUpcoming = event.status === "upcoming";
  const backHref =
    event.status === "upcoming" ? "/events/upcoming" : "/events/past";

  return (
    <>
      <main className="relative min-h-screen overflow-hidden pb-16">
        <div className="relative h-[45vh] min-h-[280px] max-h-[480px] w-full overflow-hidden">
          <Image
            src={event.bannerImage}
            alt={event.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />
        </div>

        <div className="pointer-events-none absolute inset-0 top-[30%]" aria-hidden="true">
          <div className="absolute right-[-8%] top-[10%] h-[20rem] w-[20rem] rounded-full bg-primary/5 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-4xl px-5 md:px-8 lg:px-10">
          <div className="-mt-24 md:-mt-28">
            <Link
              href={backHref}
              className="mb-8 inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-text-secondary transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5" />
              Back to {isUpcoming ? "Upcoming" : "Past"} Events
            </Link>

            <motion.div
              initial="initial"
              animate="animate"
              className="space-y-6"
            >
              <motion.div variants={headingVariants} className="flex flex-wrap gap-2">
                {event.isFeatured && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-card/80 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
                    <Sparkles className="size-3" />
                    Featured
                  </span>
                )}
                <span
                  className={`rounded-full border px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur-sm ${
                    isUpcoming
                      ? "border-primary/30 bg-primary/10 text-golden"
                      : "border-border/60 bg-card/80 text-warm-gray"
                  }`}
                >
                  {isUpcoming ? "Upcoming" : "Past Event"}
                </span>
              </motion.div>

              <motion.h1
                variants={headingVariants}
                className="font-heading text-3xl font-semibold leading-tight tracking-wide text-text sm:text-4xl md:text-5xl"
              >
                {event.title}
              </motion.h1>

              <motion.p
                variants={headingVariants}
                className="font-sans text-base leading-relaxed text-text-secondary md:text-lg"
              >
                {event.shortDescription}
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-10 grid gap-4 sm:grid-cols-3"
            >
              <div className="rounded-xl border border-border/50 bg-card/40 p-5">
                <Calendar className="mb-3 size-5 text-primary" strokeWidth={1.5} />
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-warm-gray">
                  Date
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-text">
                  {formatEventDate(event.dateTime.start)}
                </p>
              </div>

              <div className="rounded-xl border border-border/50 bg-card/40 p-5">
                <Clock className="mb-3 size-5 text-primary" strokeWidth={1.5} />
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-warm-gray">
                  Time
                </p>
                <p className="mt-2 font-sans text-sm text-text">
                  {event.dateTime.timeLabel}
                </p>
              </div>

              <div className="rounded-xl border border-border/50 bg-card/40 p-5 sm:col-span-1">
                <MapPin className="mb-3 size-5 text-primary" strokeWidth={1.5} />
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-warm-gray">
                  Venue
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-text">
                  {event.location.venue}
                </p>
                <p className="mt-1 font-sans text-xs text-text-secondary">
                  {event.location.address}, {event.location.city}
                </p>
              </div>
            </motion.div>

            {event.sideAttractions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-10"
              >
                <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.3em] text-warm-gray">
                  Side Attractions
                </p>
                <div className="flex flex-wrap gap-2">
                  {event.sideAttractions.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border/50 bg-surface/50 px-4 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-text-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {event.hypeText && (
              <motion.blockquote
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="relative mt-10 overflow-hidden rounded-t-xl rounded-bl-[1.75rem] rounded-br-[1.75rem] border border-border/50 bg-card/30 px-6 py-8"
              >
                <span
                  className="pointer-events-none absolute bottom-0 left-0 h-10 w-10 rounded-bl-[1.75rem] border-b-2 border-l-2 border-primary/40"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 rounded-br-[1.75rem] border-b-2 border-r-2 border-primary/40"
                  aria-hidden="true"
                />
                <p className="font-sans text-base italic leading-relaxed text-text-secondary md:text-lg">
                  &ldquo;{event.hypeText}&rdquo;
                </p>
              </motion.blockquote>
            )}

            {isUpcoming && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
              >
                <Link
                  href="/#membership"
                  className="min-w-[200px] rounded-full bg-brand-gradient px-8 py-3.5 text-center text-xs font-medium uppercase tracking-[0.22em] text-background transition-opacity hover:opacity-90"
                >
                  Request Membership
                </Link>
                <Link
                  href="/#contact"
                  className="min-w-[200px] rounded-full border border-border px-8 py-3.5 text-center text-xs font-medium uppercase tracking-[0.22em] text-text transition-colors hover:border-primary hover:text-primary"
                >
                  Contact Us
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
