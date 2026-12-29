# Portal Lab SSR · with-portals-ssr

Reconstrucción moderna de [`with-portals-ssr`](https://github.com/igormclven/with-portals-ssr) para **Next.js 16 App Router**, **React 19** y **TypeScript 7**. El objetivo sigue siendo el mismo —un modal renderizado en servidor— pero el mecanismo cambia: en lugar de `@jesstelford/react-portal-universal`, se usa un **slot paralelo `@modal`** con **rutas interceptoras**.

## Por qué cambia el enfoque

El ejemplo original de 2022 montaba el modal con `@jesstelford/react-portal-universal` desde `pages/_document.js`: recolectaba portales durante el render, inyectaba HTML con cheerio y lo eliminaba en cliente antes de hidratar. Ese paquete solo declara compatibilidad con React 16, su última versión es de 2019 y Vercel eliminó el ejemplo oficial `with-portals-ssr` en noviembre de 2026 por depender de una librería abandonada.

Además, React 19.3.1 sigue sin permitir `createPortal` durante el render de servidor. En App Router el patrón equivalente —y recomendado— es renderizar el contenido del modal como Server Component en un slot paralelo, interceptar la navegación cliente y mantener la página completa como fallback para cargas directas o sin JavaScript.

## Stack

- Node.js `26.14.0` y npm `12.2.3`
- Next.js `16.5.3` con App Router y Turbopack
- React y React DOM `19.3.1`
- TypeScript `7.1.2` en modo estricto
- CSS Modules con tokens propios y modo claro/oscuro automático
- Vitest, Testing Library, Oxlint, Oxfmt, Playwright y `@axe-core/playwright`

## Rutas

| Ruta                                | Contenido                                                                                           |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| `/`                                 | Galería de seis piezas, explicación del patrón y esquema de rutas.                                  |
| `/photos/[slug]`                    | Página completa de la pieza, generada estáticamente con `generateStaticParams` y metadatos.         |
| Navegación cliente desde la galería | La ruta interceptora `@modal/(.)photos/[slug]` abre el diálogo sobre la galería y actualiza la URL. |
| `/photos/pieza-inexistente`         | 404 personalizada.                                                                                  |

## Funcionalidades

- **Modal con URL propia:** abrir una pieza desde la galería actualiza la URL a `/photos/[slug]` sin abandonar la página; recargar o entrar directo muestra la página completa.
- **Contenido de servidor:** `PhotoContent` es un Server Component compartido por el modal y la página completa. El HTML incluye título, resumen, descripción, ficha técnica y metadatos.
- **Mejora progresiva:** los enlaces de la galería son `<Link>` normales; sin JavaScript navegan a la página completa. El modal usa `<dialog>` nativo con `showModal()`, foco atrapado, Escape y bloqueo de scroll.
- **Navegación entre piezas:** desde el modal se puede pasar a la pieza anterior o siguiente sin cerrarlo; los enlaces usan `replace` para no llenar el historial y que «Cerrar» vuelva a la galería.
- **Islas cliente:** «Me gusta» con `aria-pressed` y «Copiar enlace» con Clipboard API y región de estado, hidratadas dentro del contenido servidor.
- **Accesibilidad:** foco devuelto a la tarjeta de origen, etiquetas ARIA, foco visible, `prefers-reduced-motion`, diseño responsive y auditoría axe en inicio, modal y página completa.

## Empezar

```bash
nvm use
npm ci
npm run dev
```

Abre <http://localhost:3000>.

Para servir el build de producción:

```bash
npm run build
npm run start
```

## Scripts

| Script                 | Descripción                                                      |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo con Turbopack.                            |
| `npm run build`        | Build de producción.                                             |
| `npm run start`        | Sirve el build de producción.                                    |
| `npm run typecheck`    | Genera tipos de rutas y ejecuta TypeScript sin emitir archivos.  |
| `npm run lint`         | Oxlint con reglas de TypeScript, React, Next.js y accesibilidad. |
| `npm run format`       | Aplica Oxfmt.                                                    |
| `npm run format:check` | Comprueba el formato sin escribir.                               |
| `npm test`             | Pruebas unitarias y de componentes con Vitest.                   |
| `npm run test:watch`   | Vitest en modo observador.                                       |
| `npm run test:e2e`     | Playwright contra un build de producción en Chromium.            |
| `npm run audit`        | Auditoría de dependencias con nivel moderado.                    |
| `npm run check`        | Formato, lint, tipos, pruebas y build.                           |

## Estructura

```text
src/
  app/
    layout.tsx                    # Recibe children y el slot modal; header y footer
    page.tsx                      # Galería y explicación
    globals.css                   # Tokens, tema claro/oscuro y scroll lock
    page.module.css               # Estilos de la galería, detalle y modal
    not-found.tsx                 # 404 personalizada
    error.tsx                     # Error boundary cliente
    icon.svg                      # Icono de la aplicación
    photos/[slug]/page.tsx        # Página completa SSG con generateMetadata
    @modal/
      default.tsx                 # Sin modal: devuelve null
      (.)photos/[slug]/page.tsx   # Ruta interceptora que abre el diálogo
  components/
    site-chrome.tsx               # Header y footer
    photo-card.tsx                # Tarjeta de la galería con Link
    photo-content.tsx             # Server Component compartido
    photo-art.tsx                 # Ilustración SVG generada por pieza
    photo-actions.tsx             # Isla cliente: Me gusta y Copiar enlace
    modal-shell.tsx               # <dialog> nativo, cierre y foco
    modal-shell.module.css        # Estilos del diálogo
    photo-art.module.css          # Estilos de la ilustración
  lib/
    photos.ts                     # Datos de las seis piezas y helpers
tests/                            # Pruebas unitarias y de componentes
e2e/                              # Pruebas de navegador, SSR, no-JS y axe
```

## Cómo funciona la intercepción

```text
app/
  layout.tsx                    # recibe children y el slot modal
  page.tsx                      # galería
  photos/[slug]/page.tsx        # página completa (SSG)
  @modal/
    default.tsx                 # null si no hay modal
    (.)photos/[slug]/page.tsx   # ruta interceptora → modal
```

- `@modal` es un slot paralelo del layout raíz. Su `default.tsx` devuelve `null`, así que en una carga directa no se renderiza nada en el slot.
- `(.)photos/[slug]` intercepta `/photos/[slug]` cuando la navegación ocurre en cliente desde la galería y renderiza `ModalShell` con el mismo `PhotoContent`.
- `ModalShell` es un Client Component que recibe el contenido servidor como `children`, abre el `<dialog>` con `showModal()` y al cerrar usa `router.back()` (o `router.push("/")` si no hay historial).
- Al recargar `/photos/[slug]` no hay intercepción: Next sirve la página completa generada en build con su propio HTML y metadatos.

## Verificación SSR

Las pruebas E2E solicitan el HTML de producción de `/photos/umbral-cromatico` y comprueban que contiene el título, el resumen, la ficha técnica y el marcado de la isla cliente (`Me gusta`), además de la etiqueta `<title>` generada por `generateMetadata`. También ejecutan la navegación con JavaScript desactivado para confirmar el fallback a la página completa.

## Pruebas

```bash
npm run check
npm run test:e2e
```

- **Vitest:** datos y vecinos circulares, botones de like/copiar con Clipboard API simulada y comportamiento de `ModalShell` con router simulado.
- **Playwright:** apertura interceptora, navegación entre piezas dentro del modal, cierre con botón/Escape, devolución de foco, carga directa SSR, comprobación del HTML de producción, fallback sin JavaScript, 404, responsive a 375 px y auditoría axe.

## Migración realizada

| Antes (2022)                                                           | Ahora                                                               |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Pages Router (`pages/_app.js`, `pages/_document.js`, `pages/index.js`) | App Router (`src/app/layout.tsx`, `page.tsx`, `@modal/...`)         |
| `@jesstelford/react-portal-universal` + cheerio                        | Slot paralelo `@modal` + ruta interceptora `(.)photos/[slug]`       |
| React 17 y JavaScript sin tipos                                        | React 19 y TypeScript 7 estricto                                    |
| `next: "latest"` sin lockfile                                          | `next@16.5.3` fijado con `package-lock.json`                        |
| Modal siempre abierto al cargar y sin URL propia                       | Modal con URL, cierre con historial y página completa como fallback |
| Contenido inyectado con `renderToStaticMarkup` y eliminado al hidratar | Server Component compartido, HTML SSR real e isla cliente hidratada |
| Sin lint, formato, pruebas ni accesibilidad automatizada               | Oxlint, Oxfmt, Vitest, Testing Library, Playwright y axe            |

## Límites

Es una demo educativa sin backend, autenticación ni persistencia. «Me gusta» vive en memoria y se reinicia al navegar o recargar; «Copiar enlace» usa la Clipboard API del navegador y muestra error si no está disponible. El patrón de rutas interceptoras requiere JavaScript para mostrar el modal; sin JavaScript se sirve la página completa, que es el comportamiento deseado.

Para portales DOM con `createPortal` (modales cliente, toasts, event bubbling) consulta el repo hermano [`with-portals`](https://github.com/igormclven/with-portals).

Basado en el ejemplo original [`examples/with-portals-ssr`](https://github.com/vercel/next.js/tree/canary/examples/with-portals-ssr) de Next.js, retirado por Vercel en noviembre de 2026.
