"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { GalleryFolder } from "@/types/gallery";
import { Footer } from "@/components/footer";
import { FolderCard } from "./folder-card";

const headingVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

type GalleryPageContentProps = {
  folders: GalleryFolder[];
};

export function GalleryPageContent({ folders }: GalleryPageContentProps) {
  return (
    <>
      <main className="relative min-h-screen overflow-hidden pt-24 pb-16 md:pt-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute right-[-8%] top-[12%] h-[22rem] w-[22rem] rounded-full bg-primary/5 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <Link
            href="/#gallery"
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
              Photo Archive
            </motion.p>
            <motion.h1
              variants={headingVariants}
              className="font-heading text-2xl font-semibold leading-tight tracking-wide text-text sm:text-2xl md:text-3xl lg:whitespace-nowrap lg:text-4xl"
            >
              Gallery Folders
            </motion.h1>
            <motion.p
              variants={headingVariants}
              className="mt-5 font-sans text-base leading-relaxed text-text-secondary"
            >
              Browse our collections — each folder holds memories from the
              SunCity Mingles 22 experience.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {folders.map((folder, index) => (
              <FolderCard key={folder.id} folder={folder} index={index} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
