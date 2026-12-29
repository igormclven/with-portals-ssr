"use client";

import { useState } from "react";
import styles from "@/app/page.module.css";

type CopyState = "idle" | "copied" | "error";

export function PhotoActions() {
  const [liked, setLiked] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  async function handleCopy() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API no disponible");
      }
      await navigator.clipboard.writeText(window.location.href);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div className={styles.actions}>
      <button
        type="button"
        className={`${styles.button} ${liked ? styles.buttonActive : styles.buttonSecondary}`}
        aria-pressed={liked}
        onClick={() => setLiked((value) => !value)}
      >
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
          <path
            d="M12 20.5 4.8 13.7a4.7 4.7 0 0 1 0-6.7 4.7 4.7 0 0 1 6.7 0l.5.5.5-.5a4.7 4.7 0 0 1 6.7 0 4.7 4.7 0 0 1 0 6.7Z"
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
        Me gusta
      </button>

      <button type="button" className={styles.buttonSecondary} onClick={handleCopy}>
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
          <path
            d="M9 9h10v10H9zM5 15V5h10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Copiar enlace
      </button>

      <output className={styles.copyStatus} aria-live="polite">
        {copyState === "copied"
          ? "Enlace copiado al portapapeles"
          : copyState === "error"
            ? "No se pudo copiar el enlace"
            : ""}
      </output>
    </div>
  );
}
