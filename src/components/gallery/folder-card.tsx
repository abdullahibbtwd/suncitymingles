"use client";

import { motion } from "framer-motion";
import { FolderOpen, Images } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { GalleryFolder } from "@/types/gallery";

type FolderCardProps = {
  folder: GalleryFolder;
  index?: number;
};

export function FolderCard({ folder, index = 0 }: FolderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
    >
      <Link
        href={`/gallery/${folder.slug}`}
        className="group block overflow-hidden rounded-t-xl rounded-bl-[1.75rem] rounded-br-[1.75rem] border border-border/60 bg-card/30 transition-all duration-500 hover:border-primary/25 hover:shadow-[0_20px_56px_rgba(237,152,41,0.08)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={folder.coverImage}
            alt={folder.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

          <div className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full border border-primary/30 bg-background/80 text-primary backdrop-blur-sm">
            <FolderOpen className="size-4" strokeWidth={1.5} />
          </div>
        </div>

        <div className="space-y-3 px-5 py-5">
          <h3 className="font-heading text-xl font-semibold tracking-wide text-text transition-colors group-hover:text-primary">
            {folder.name}
          </h3>
          <p className="line-clamp-2 font-sans text-sm leading-relaxed text-text-secondary">
            {folder.description}
          </p>
          <div className="flex items-center gap-2 text-warm-gray">
            <Images className="size-3.5" strokeWidth={1.5} />
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em]">
              {folder.images.length} Photos
            </span>
          </div>
        </div>

        <div className="relative rounded-bl-[1.75rem] rounded-br-[1.75rem] border-t border-border/40 bg-surface/40 px-5 py-3">
          <span
            className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 rounded-bl-[1.75rem] border-b-2 border-l-2 border-primary/40"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 rounded-br-[1.75rem] border-b-2 border-r-2 border-primary/40"
            aria-hidden="true"
          />
          <p className="text-center font-sans text-[9px] font-medium uppercase tracking-[0.26em] text-warm-gray">
            Open Folder
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
