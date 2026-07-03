import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FolderDetailPage } from "@/components/gallery/folder-detail-page";
import { getAllFolderSlugs, getFolderBySlug } from "@/data/gallery";

type PageProps = {
  params: Promise<{ folderSlug: string }>;
};

export async function generateStaticParams() {
  return getAllFolderSlugs().map((folderSlug) => ({ folderSlug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { folderSlug } = await params;
  const folder = getFolderBySlug(folderSlug);

  if (!folder) {
    return { title: "Folder Not Found | SunCity Mingles 22 Club" };
  }

  return {
    title: `${folder.name} | Gallery | SunCity Mingles 22 Club`,
    description: folder.description,
  };
}

export default async function FolderPage({ params }: PageProps) {
  const { folderSlug } = await params;
  const folder = getFolderBySlug(folderSlug);

  if (!folder) {
    notFound();
  }

  return <FolderDetailPage folder={folder} />;
}
