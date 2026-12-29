import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import "./globals.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: {
    default: "Portal Lab SSR · Portales renderizados en servidor",
    template: "%s · Portal Lab SSR",
  },
  description:
    "Galería interactiva con modales renderizados en servidor mediante slot paralelo y rutas interceptoras en Next.js 16, React 19 y TypeScript 7.",
  icons: "/icon.svg",
};

interface RootLayoutProps {
  children: ReactNode;
  modal: ReactNode;
}

export default function RootLayout({ children, modal }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>
        <SiteHeader />
        <div className={styles.shell}>{children}</div>
        <SiteFooter />
        {modal}
      </body>
    </html>
  );
}
