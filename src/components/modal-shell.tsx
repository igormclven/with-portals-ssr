"use client";

// El backdrop de <dialog> se detecta con un clic cuyo target es el propio diálogo.
// Oxlint no reconoce ese comportamiento nativo del elemento.
// oxlint-disable jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions

import { useRouter } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useRef } from "react";
import styles from "./modal-shell.module.css";

export function ModalShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const closingRef = useRef(false);

  const close = useCallback(() => {
    if (closingRef.current) {
      return;
    }

    closingRef.current = true;

    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }, [router]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    returnFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      const previous = returnFocusRef.current;
      if (previous?.isConnected) {
        previous.focus();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="photo-modal-title"
      aria-describedby="photo-modal-summary"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          close();
        }
      }}
    >
      <div className={styles.panel}>
        <div className={styles.topbar}>
          <span className={styles.eyebrow}>Vista rápida</span>
          <button
            type="button"
            className={styles.close}
            onClick={close}
            aria-label="Cerrar vista rápida"
          >
            <span>Cerrar</span>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </dialog>
  );
}
