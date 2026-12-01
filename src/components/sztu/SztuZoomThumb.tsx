"use client";

import { useEffect, useState } from "react";
import styles from "./sztu.module.scss";

interface SztuZoomThumbProps {
  src: string;
  alt: string;
  position?: "center" | "top" | "upper";
  textLabel?: string;
}

export function SztuZoomThumb({
  src,
  alt,
  position = "center",
  textLabel,
}: SztuZoomThumbProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const posClass =
    position === "top"
      ? styles.posTop
      : position === "upper"
        ? styles.posUpper
        : "";

  return (
    <>
      {textLabel ? (
        <button
          type="button"
          className={styles.textZoomTrigger}
          onClick={() => setOpen(true)}
        >
          {textLabel}
        </button>
      ) : (
        <button
          type="button"
          className={styles.stripThumbBtn}
          onClick={() => setOpen(true)}
          aria-label={`放大查看：${alt}`}
        >
          <img
            src={src}
            alt={alt}
            className={`${styles.stripThumbImg} ${posClass}`}
          />
          <span className={styles.thumbZoomPill} aria-hidden="true">
            放大 ⤢
          </span>
        </button>
      )}

      {open && (
        <dialog
          open
          className={styles.lightboxOverlay}
          aria-modal="true"
          aria-label={alt}
        >
          <button
            type="button"
            className={styles.lightboxBackdrop}
            onClick={() => setOpen(false)}
            aria-label="关闭大图预览"
          />
          <div className={styles.lightboxTopBar}>
            <span className={styles.lightboxTitle}>{alt}</span>
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setOpen(false)}
            >
              关闭 · ESC
            </button>
          </div>
          <div className={styles.lightboxCanvas}>
            <img src={src} alt={alt} className={styles.lightboxImg} />
          </div>
        </dialog>
      )}
    </>
  );
}
