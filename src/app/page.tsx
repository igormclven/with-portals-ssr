import Link from "next/link";
import { PhotoCard } from "@/components/photo-card";
import { photos } from "@/lib/photos";
import styles from "./page.module.css";

const routeSnippet = `app/
  layout.tsx                    # recibe children y el slot modal
  page.tsx                      # galería
  photos/[slug]/page.tsx        # página completa (SSG)
  @modal/
    default.tsx                 # null si no hay modal
    (.)photos/[slug]/page.tsx   # ruta interceptora → modal`;

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Galería SSR · Next.js 16 · React 19</p>
          <h1>Portales que también existen en el servidor</h1>
          <p className={styles.heroLead}>
            Un modal con URL propia, contenido renderizado en servidor y una página completa cuando
            se abre directamente. Sin dependencias abandonadas y sin esperar a que JavaScript pinte
            el contenido.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryLink} href="#galeria">
              Explorar la galería
            </a>
            <Link className={styles.secondaryLink} href="/photos/umbral-cromatico">
              Ver una pieza completa
            </Link>
          </div>
        </div>

        <div className={styles.diagram} aria-label="Esquema del modal con rutas interceptoras">
          <p className={styles.diagramTitle}>Una URL, dos presentaciones</p>
          <div className={styles.diagramFlow}>
            <div className={styles.diagramNode}>
              <span className={styles.diagramStep}>1</span>
              <div>
                <strong>Galería</strong>
                <span>Clic en una pieza con Link</span>
              </div>
            </div>
            <div className={styles.diagramArrow} aria-hidden="true">
              ↓
            </div>
            <div className={`${styles.diagramNode} ${styles.diagramNodeAccent}`}>
              <span className={styles.diagramStep}>2</span>
              <div>
                <strong>Ruta interceptora</strong>
                <span>@modal/(.)photos/[slug]</span>
              </div>
            </div>
            <div className={styles.diagramArrow} aria-hidden="true">
              ↓
            </div>
            <div className={styles.diagramTarget}>
              <span className={styles.diagramTargetLabel}>Misma URL, recarga o sin JS</span>
              <strong>photos/[slug] · página completa</strong>
            </div>
          </div>
        </div>
      </section>

      <section id="galeria" className={styles.section} aria-labelledby="galeria-title">
        <div className={styles.sectionHeader}>
          <h2 id="galeria-title">Seis piezas, una URL cada una</h2>
          <p>
            Haz clic en cualquier tarjeta para abrir la vista rápida sobre la galería. La URL
            cambia, el contenido viaja desde el servidor y Escape o «Cerrar» te devuelven donde
            estabas.
          </p>
        </div>

        <div className={styles.gallery}>
          {photos.map((photo) => (
            <PhotoCard key={photo.slug} photo={photo} />
          ))}
        </div>
      </section>

      <section id="como-funciona" className={styles.section} aria-labelledby="como-title">
        <div className={styles.sectionHeader}>
          <h2 id="como-title">Cómo funciona sin createPortal en servidor</h2>
          <p>
            React 19 sigue sin permitir <code>createPortal</code> durante el render de servidor. En
            App Router, el equivalente moderno es componer un slot paralelo y interceptar la ruta
            cuando la navegación ocurre en cliente.
          </p>
        </div>

        <div className={styles.explainerGrid}>
          <article className={styles.infoCard}>
            <h3>1. Slot paralelo</h3>
            <p>
              El layout raíz recibe <code>children</code> y <code>modal</code>. La galería permanece
              montada detrás mientras el slot <code>@modal</code> muestra la pieza activa.
            </p>
          </article>

          <article className={styles.infoCard}>
            <h3>2. Contenido de servidor</h3>
            <p>
              <code>PhotoContent</code> es un Server Component compartido por el modal y la página
              completa. Los datos y el HTML se generan en servidor; solo los botones son islas
              cliente.
            </p>
          </article>

          <article className={styles.infoCard}>
            <h3>3. Mejora progresiva</h3>
            <p>
              Si recargas o entras directo a la URL, se renderiza la página completa. Sin
              JavaScript, el enlace de la galería sigue funcionando como navegación normal.
            </p>
          </article>
        </div>

        <div className={styles.codePanel}>
          <div>
            <h3>Estructura de rutas</h3>
            <p>
              La ruta interceptora <code>(.)photos/[slug]</code> coincide con el mismo nivel que{" "}
              <code>photos/[slug]</code> y solo se activa en navegación cliente.
            </p>
          </div>
          <pre className={styles.codeBlock}>
            <code>{routeSnippet}</code>
          </pre>
        </div>

        <p className={styles.legacyNote}>
          El ejemplo original de 2022 usaba <code>@jesstelford/react-portal-universal</code> y{" "}
          <code>pages/_document.js</code> para inyectar HTML con cheerio. Esa librería no recibe
          versiones desde 2019 y su peer dependency sigue en React 16. Este repo conserva el nombre{" "}
          <code>with-portals-ssr</code>, pero implementa el patrón actual de App Router. Para
          portales cliente reales con <code>createPortal</code>, visita{" "}
          <a
            className={styles.textLink}
            href="https://github.com/igormclven/with-portals"
            target="_blank"
            rel="noopener noreferrer"
          >
            with-portals
          </a>
          .
        </p>
      </section>
    </main>
  );
}
