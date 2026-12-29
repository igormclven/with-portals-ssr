import Link from "next/link";
import styles from "./page.module.css";

export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <div>
        <p className={styles.eyebrow}>Error 404</p>
        <h1>Pieza no encontrada</h1>
        <p>La pieza que buscas no forma parte de la colección o ha cambiado de URL.</p>
        <Link className={styles.primaryLink} href="/">
          Volver a la galería
        </Link>
      </div>
    </main>
  );
}
