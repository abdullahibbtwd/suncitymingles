"use client";

import { motion, type Variants } from "framer-motion";
import type { LandingMosaicImage } from "@/types/gallery";
import { ViewAllButton } from "@/components/events/view-all-button";
import { GalleryMosaic } from "./gallery-mosaic";

const headingVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

type GallerySectionProps = {
  images: LandingMosaicImage[];
};

export function GallerySection({ images }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="relative scroll-mt-20 overflow-hidden border-t border-border/40 py-20 md:scroll-mt-24 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-[-8%] top-[20%] h-[22rem] w-[22rem] rounded-full bg-primary/4 blur-[100px]" />
        <div className="absolute right-[-5%] bottom-[15%] h-px w-[30%] bg-gradient-to-l from-border to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12 max-w-2xl lg:max-w-none"
        >
          <motion.p
            variants={headingVariants}
            className="mb-4 text-[11px] font-medium uppercase tracking-[0.45em] text-warm-gray"
          >
            Visual Archive
          </motion.p>
          <motion.h2
            variants={headingVariants}
            className="font-heading text-2xl font-semibold leading-tight tracking-wide text-text sm:text-2xl md:text-3xl lg:whitespace-nowrap lg:text-4xl"
          >
            Moments of{" "}
            <span className="bg-brand-gradient bg-clip-text text-transparent">
              Brotherhood
            </span>
          </motion.h2>
          <motion.p
            variants={headingVariants}
            className="mt-5 font-sans text-base leading-relaxed text-text-secondary"
          >
            A curated glimpse into the life of SunCity Mingles 22 — gatherings,
            celebrations, and the bonds we build together.
          </motion.p>
        </motion.div>

        <GalleryMosaic images={images} />
        <ViewAllButton href="/gallery" label="View Gallery" />
      </div>
    </section>
  );
}
