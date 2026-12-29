"use client";

import styles from "./page.module.css";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className={styles.notFound}>
      <div>
        <p className={styles.eyebrow}>Error inesperado</p>
        <h1>No se pudo cargar la pieza</h1>
        <p>Ha ocurrido un problema al preparar esta vista.</p>
        <button type="button" className={styles.primaryLink} onClick={reset}>
          Reintentar
        </button>
      </div>
    </main>
  );
}
