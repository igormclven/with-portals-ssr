import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhotoContent } from "@/components/photo-content";
import { getPhoto, photos } from "@/lib/photos";
import styles from "@/app/page.module.css";

interface PhotoPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return photos.map((photo) => ({ slug: photo.slug }));
}

export async function generateMetadata({ params }: PhotoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const photo = getPhoto(slug);

  if (!photo) {
    return { title: "Pieza no encontrada" };
  }

  return {
    title: photo.title,
    description: photo.summary,
  };
}

export default async function PhotoPage({ params }: PhotoPageProps) {
  const { slug } = await params;
  const photo = getPhoto(slug);

  if (!photo) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <PhotoContent photo={photo} variant="page" />
    </main>
  );
}
