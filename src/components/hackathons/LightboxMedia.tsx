"use client";

import { useEffect, useState } from "react";
import styles from "./hackathons.module.scss";

interface LightboxMediaProps {
  src: string;
  alt: string;
  label?: string;
  frameClassName?: string;
  imgClassName?: string;
}

export function LightboxMedia({
  src,
  alt,
  label,
  frameClassName,
  imgClassName,
}: LightboxMediaProps) {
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

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${styles.zoomTrigger} ${frameClassName ?? ""}`}
        aria-label={`放大查看：${label ?? alt}`}
      >
        <img src={src} alt={alt} className={imgClassName ?? styles.mediaImg} />
        <span className={styles.zoomBadge} aria-hidden="true">
          点击放大
        </span>
      </button>

      {open && (
        <dialog open className={styles.lightboxOverlay} aria-modal="true" aria-label={label ?? alt}>
          <button
            type="button"
            className={styles.lightboxBackdrop}
            onClick={() => setOpen(false)}
            aria-label="关闭大图预览"
          />
          <div className={styles.lightboxTopBar}>
            <span className={styles.lightboxTitle}>{label ?? alt}</span>
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setOpen(false)}
              aria-label="关闭大图预览"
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
