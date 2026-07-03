export type MosaicSlot = "top-left" | "top-right" | "center" | "bottom-left" | "bottom-right";

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
};

export type GalleryFolder = {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  images: GalleryImage[];
};

export type LandingMosaicImage = GalleryImage & {
  slot: MosaicSlot;
};
