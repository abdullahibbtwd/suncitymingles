import type { GalleryFolder, LandingMosaicImage } from "@/types/gallery";

export function mingleImage(num: number): string {
  return `/mingle (${num}).png`;
}

const allMingleImages = Array.from({ length: 11 }, (_, i) => ({
  id: `mingle-${i + 1}`,
  src: mingleImage(i + 1),
  alt: `SunCity Mingles 22 Club moment ${i + 1}`,
}));

export const galleryFolders: GalleryFolder[] = [
  {
    id: "folder-gatherings",
    name: "Club Gatherings",
    slug: "club-gatherings",
    description: "Moments from our exclusive club meetups and social evenings.",
    coverImage: mingleImage(1),
    images: allMingleImages.slice(0, 4),
  },
  {
    id: "folder-formal",
    name: "Formal Evenings",
    slug: "formal-evenings",
    description: "Refined nights of distinction, style, and brotherhood.",
    coverImage: mingleImage(5),
    images: allMingleImages.slice(4, 7),
  },
  {
    id: "folder-brotherhood",
    name: "Brotherhood Moments",
    slug: "brotherhood-moments",
    description: "Candid captures of laughter, unity, and lasting bonds.",
    coverImage: mingleImage(8),
    images: allMingleImages.slice(7, 11),
  },
];

export const landingMosaicImages: LandingMosaicImage[] = [
  { ...allMingleImages[2], slot: "top-left" },
  { ...allMingleImages[6], slot: "top-right" },
  { ...allMingleImages[4], slot: "center" },
  { ...allMingleImages[0], slot: "bottom-left" },
  { ...allMingleImages[9], slot: "bottom-right" },
];

export function getFolderBySlug(slug: string): GalleryFolder | undefined {
  return galleryFolders.find((folder) => folder.slug === slug);
}

export function getAllFolderSlugs(): string[] {
  return galleryFolders.map((folder) => folder.slug);
}
