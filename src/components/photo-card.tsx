import Link from "next/link";
import type { Photo } from "@/lib/photos";
import { PhotoArt } from "./photo-art";
import styles from "@/app/page.module.css";

export function PhotoCard({ photo }: { photo: Photo }) {
  return (
    <Link
      href={`/photos/${photo.slug}`}
      scroll={false}
      className={styles.card}
      data-testid={`photo-card-${photo.slug}`}
    >
      <div className={styles.cardArt}>
        <PhotoArt photo={photo} variant="card" />
        <span className={styles.cardBadge}>
          {photo.category} · {photo.year}
        </span>
      </div>
      <div className={styles.cardBody}>
        <h3>{photo.title}</h3>
        <p>{photo.summary}</p>
        <span className={styles.cardCta}>Abrir vista rápida →</span>
      </div>
    </Link>
  );
}
