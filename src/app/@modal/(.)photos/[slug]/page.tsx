import { notFound } from "next/navigation";
import { ModalShell } from "@/components/modal-shell";
import { PhotoContent } from "@/components/photo-content";
import { getPhoto } from "@/lib/photos";

interface PhotoModalPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PhotoModalPage({ params }: PhotoModalPageProps) {
  const { slug } = await params;
  const photo = getPhoto(slug);

  if (!photo) {
    notFound();
  }

  return (
    <ModalShell>
      <PhotoContent photo={photo} variant="modal" />
    </ModalShell>
  );
}
