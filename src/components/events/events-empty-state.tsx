"use client";

import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

export function EventsEmptyState({ variant }: { variant: "past" | "upcoming" }) {
  const message =
    variant === "past"
      ? "No past events yet. Our story is just getting started."
      : "No upcoming events at the moment. Check back soon.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-t-2xl rounded-bl-[2rem] rounded-br-[2rem] border border-dashed border-border/70 bg-surface/30 px-8 py-14 text-center"
    >
      <span
        className="pointer-events-none absolute bottom-0 left-0 h-10 w-10 rounded-bl-[2rem] border-b border-l border-primary/25"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 rounded-br-[2rem] border-b border-r border-primary/25"
        aria-hidden="true"
      />

      <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full border border-border/60 bg-card/50 text-warm-gray">
        <CalendarDays className="size-5" strokeWidth={1.5} />
      </div>
      <p className="font-sans text-sm text-text-secondary">{message}</p>
    </motion.div>
  );
}
