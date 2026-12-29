import Link from "next/link";
import { getPhotoNeighbors, type Photo } from "@/lib/photos";
import { PhotoActions } from "./photo-actions";
import { PhotoArt } from "./photo-art";
import styles from "@/app/page.module.css";

interface PhotoContentProps {
  photo: Photo;
  variant: "modal" | "page";
}

export function PhotoContent({ photo, variant }: PhotoContentProps) {
  const isModal = variant === "modal";
  const Heading = isModal ? "h2" : "h1";
  const titleId = isModal ? "photo-modal-title" : "photo-page-title";
  const summaryId = isModal ? "photo-modal-summary" : "photo-page-summary";
  const { previous, next } = getPhotoNeighbors(photo.slug);

  return (
    <article
      className={`${styles.detail} ${isModal ? styles.detailModal : styles.detailPage}`}
      data-variant={variant}
    >
      <div className={styles.detailArt}>
        <PhotoArt photo={photo} variant={isModal ? "modal" : "page"} />
        <span className={styles.detailBadge}>
          {photo.category} · {photo.year}
        </span>
      </div>

      <div className={styles.detailBody}>
        <p className={styles.detailKicker}>Colección permanente</p>
        <Heading id={titleId} className={styles.detailTitle}>
          {photo.title}
        </Heading>
        <p id={summaryId} className={styles.detailSummary}>
          {photo.summary}
        </p>
        <p className={styles.detailDescription}>{photo.description}</p>

        <dl className={styles.detailFacts}>
          {photo.details.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>

        <PhotoActions key={photo.slug} />

        <nav className={styles.detailNav} aria-label="Otras piezas de la colección">
          <Link
            href={`/photos/${previous.slug}`}
            replace={isModal}
            scroll={false}
            className={styles.detailNavLink}
          >
            <span className={styles.detailNavLabel}>← Anterior</span>
            <strong>{previous.title}</strong>
          </Link>
          <Link
            href={`/photos/${next.slug}`}
            replace={isModal}
            scroll={false}
            className={styles.detailNavLink}
          >
            <span className={styles.detailNavLabel}>Siguiente →</span>
            <strong>{next.title}</strong>
          </Link>
        </nav>

        {!isModal ? (
          <div className={styles.detailBack}>
            <Link href="/" className={styles.buttonSecondary}>
              ← Volver a la galería
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}
