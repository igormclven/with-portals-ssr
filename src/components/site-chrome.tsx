import Link from "next/link";
import styles from "@/app/page.module.css";

export function SiteHeader() {
  return (
    <header className={styles.siteHeader}>
      <div className={styles.siteHeaderInner}>
        <Link href="/" className={styles.brand} aria-label="Portal Lab SSR, volver al inicio">
          <span className={styles.brandMark} aria-hidden="true">
            <svg viewBox="0 0 32 32" width="22" height="22">
              <rect
                x="4"
                y="5"
                width="14"
                height="14"
                rx="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <rect x="13" y="12" width="15" height="15" rx="4" fill="currentColor" />
            </svg>
          </span>
          <span className={styles.brandText}>
            Portal Lab <em>SSR</em>
          </span>
        </Link>

        <nav className={styles.siteNav} aria-label="Navegación principal">
          <Link href="/#galeria">Galería</Link>
          <Link href="/#como-funciona">Cómo funciona</Link>
          <a
            href="https://github.com/igormclven/with-portals-ssr"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.siteFooter}>
      <div className={styles.siteFooterInner}>
        <p>
          Portal Lab SSR · modal con URL y HTML de servidor en Next.js 16, React 19 y TypeScript 7.
        </p>
        <div className={styles.siteFooterLinks}>
          <a
            href="https://github.com/igormclven/with-portals"
            target="_blank"
            rel="noopener noreferrer"
          >
            Versión con portales cliente
          </a>
          <a
            href="https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes"
            target="_blank"
            rel="noopener noreferrer"
          >
            Rutas interceptoras
          </a>
        </div>
      </div>
    </footer>
  );
}
