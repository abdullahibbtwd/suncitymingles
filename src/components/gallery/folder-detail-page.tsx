"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Images } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { GalleryFolder } from "@/types/gallery";
import { Footer } from "@/components/footer";

const headingVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

type FolderDetailPageProps = {
  folder: GalleryFolder;
};

export function FolderDetailPage({ folder }: FolderDetailPageProps) {
  return (
    <>
      <main className="relative min-h-screen overflow-hidden pt-24 pb-16 md:pt-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-[-8%] top-[15%] h-[20rem] w-[20rem] rounded-full bg-primary/5 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
          <Link
            href="/gallery"
            className="mb-10 inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" />
            All Folders
          </Link>

          <motion.div
            initial="initial"
            animate="animate"
            className="mb-10"
          >
            <motion.p
              variants={headingVariants}
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.35em] text-warm-gray"
            >
              Folder
            </motion.p>
            <motion.h1
              variants={headingVariants}
              className="font-heading text-3xl font-semibold tracking-wide text-text sm:text-4xl"
            >
              {folder.name}
            </motion.h1>
            <motion.p
              variants={headingVariants}
              className="mt-4 max-w-xl font-sans text-base leading-relaxed text-text-secondary"
            >
              {folder.description}
            </motion.p>
            <motion.div
              variants={headingVariants}
              className="mt-4 flex items-center gap-2 text-warm-gray"
            >
              <Images className="size-4" strokeWidth={1.5} />
              <span className="font-sans text-xs uppercase tracking-[0.22em]">
                {folder.images.length} Photos
              </span>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {folder.images.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative aspect-square overflow-hidden rounded-xl border border-border/50 bg-card/30"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-background/0 transition-colors duration-300 group-hover:bg-background/10" />
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
