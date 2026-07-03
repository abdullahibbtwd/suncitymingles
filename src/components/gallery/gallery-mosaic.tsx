"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { LandingMosaicImage, MosaicSlot } from "@/types/gallery";

const slotStyles: Record<MosaicSlot, string> = {
  "top-left": "col-span-2 row-span-2 col-start-1 row-start-1 min-h-[160px] sm:min-h-[200px] lg:min-h-[260px]",
  "top-right":
    "col-span-2 row-span-1 col-start-3 row-start-1 min-h-[120px] sm:min-h-[140px] lg:min-h-[160px]",
  center:
    "col-span-2 row-span-1 col-start-3 row-start-2 min-h-[120px] sm:min-h-[140px] lg:min-h-[160px]",
  "bottom-left":
    "col-span-1 row-span-2 col-start-1 row-start-3 min-h-[120px] sm:min-h-[140px] lg:min-h-[160px]",
  "bottom-right":
    "col-span-3 row-span-2 col-start-2 row-start-3 min-h-[160px] sm:min-h-[200px] lg:min-h-[260px]",
};

type GalleryMosaicProps = {
  images: LandingMosaicImage[];
};

export function GalleryMosaic({ images }: GalleryMosaicProps) {
  return (
    <div className="grid grid-cols-4 grid-rows-4 gap-2 sm:gap-3 lg:gap-4">
      {images.map((image, index) => (
        <motion.div
          key={image.id}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
          className={`group relative overflow-hidden rounded-xl border border-border/50 bg-card/30 ${slotStyles[image.slot]}`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-primary/0 transition-all duration-300 group-hover:ring-primary/20" />
        </motion.div>
      ))}
    </div>
  );
}
