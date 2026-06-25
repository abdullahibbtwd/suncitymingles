"use client";

import { motion, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";

const itemVariants: Variants = {
  initial: { opacity: 0, x: -24 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

type ContactDetailItemProps = {
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
  href?: string;
};

export function ContactDetailItem({
  icon: Icon,
  label,
  value,
  href,
}: ContactDetailItemProps) {
  const content = (
    <motion.div
      variants={itemVariants}
      className="group flex items-start gap-4 rounded-xl border border-border/50 bg-card/40 p-5 transition-colors hover:border-primary/30 hover:bg-card/70"
    >
      <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border/80 bg-surface text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
        <Icon className="size-5" strokeWidth={1.5} />
      </div>
      <div className="min-w-0">
        <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.3em] text-warm-gray">
          {label}
        </p>
        <div className="font-sans text-sm leading-relaxed text-text-secondary transition-colors group-hover:text-text">
          {value}
        </div>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }

  return content;
}
