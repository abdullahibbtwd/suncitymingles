"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ClubEvent } from "@/types/event";

function formatEventDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

type EventCardProps = {
  event: ClubEvent;
  index?: number;
};

export function EventCard({ event, index = 0 }: EventCardProps) {
  const isUpcoming = event.status === "upcoming";
  const visibleAttractions = event.sideAttractions.slice(0, 2);
  const hiddenAttractions = event.sideAttractions.length - visibleAttractions.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
      className="group relative flex h-full flex-col"
    >
      <Link
        href={`/events/${event.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-t-xl rounded-bl-[1.75rem] rounded-br-[1.75rem] border border-border/60 bg-card/30 shadow-[0_16px_48px_rgba(0,0,0,0.3)] transition-all duration-500 hover:border-primary/25 hover:shadow-[0_20px_56px_rgba(237,152,41,0.08)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={event.bannerImage}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {event.isFeatured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-background/80 px-2 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                <Sparkles className="size-2.5" />
                Featured
              </span>
            )}
            <span
              className={`rounded-full border px-2 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.16em] backdrop-blur-sm ${
                isUpcoming
                  ? "border-primary/30 bg-primary/10 text-golden"
                  : "border-border/60 bg-background/80 text-warm-gray"
              }`}
            >
              {isUpcoming ? "Upcoming" : "Past"}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col space-y-4 px-4 py-4">
          <div className="flex-1">
            <h3 className="line-clamp-2 font-heading text-lg font-semibold leading-snug tracking-wide text-text">
              {event.title}
            </h3>
            <p className="mt-2 line-clamp-2 font-sans text-xs leading-relaxed text-text-secondary">
              {event.shortDescription}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-text-secondary">
              <Calendar className="size-3.5 shrink-0 text-primary" strokeWidth={1.5} />
              <span className="font-sans text-[11px]">
                {formatEventDate(event.dateTime.start)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary">
              <Clock className="size-3.5 shrink-0 text-primary" strokeWidth={1.5} />
              <span className="font-sans text-[11px]">
                {event.dateTime.timeLabel}
              </span>
            </div>
            <div className="flex items-start gap-2 text-text-secondary">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" strokeWidth={1.5} />
              <span className="line-clamp-2 font-sans text-[11px] leading-relaxed">
                {event.location.venue}, {event.location.city}
              </span>
            </div>
          </div>

          {event.sideAttractions.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {visibleAttractions.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/50 bg-background/50 px-2 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-text-secondary"
                >
                  {item}
                </span>
              ))}
              {hiddenAttractions > 0 && (
                <span className="rounded-full border border-border/50 bg-background/50 px-2 py-0.5 font-sans text-[9px] font-medium text-warm-gray">
                  +{hiddenAttractions}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="relative h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <div className="relative mt-auto rounded-bl-[1.75rem] rounded-br-[1.75rem] bg-surface/40 px-4 py-3">
          <span
            className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 rounded-bl-[1.75rem] border-b-2 border-l-2 border-primary/40"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 rounded-br-[1.75rem] border-b-2 border-r-2 border-primary/40"
            aria-hidden="true"
          />
          <p className="text-center font-sans text-[9px] font-medium uppercase tracking-[0.26em] text-warm-gray">
            {isUpcoming ? "View Event" : "View Recap"}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
