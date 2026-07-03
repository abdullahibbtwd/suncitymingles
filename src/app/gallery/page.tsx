import type { Metadata } from "next";
import { GalleryPageContent } from "@/components/gallery/gallery-page-content";
import { galleryFolders } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery | SunCity Mingles 22 Club",
  description:
    "Browse photo folders from SunCity Mingles 22 Club gatherings and brotherhood moments.",
};

export default function GalleryPage() {
  return <GalleryPageContent folders={galleryFolders} />;
}
