"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "@/i18n/LocaleContext";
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
  const { isEn } = useLocale();
  const [open, setOpen] = useState(false);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        handleClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [open, handleClose]);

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
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
        >
          {textLabel}
        </button>
      ) : (
        <button
          type="button"
          className={styles.stripThumbBtn}
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
          aria-label={isEn ? `Enlarge image: ${alt}` : `放大查看：${alt}`}
        >
          <img
            src={src}
            alt={alt}
            className={`${styles.stripThumbImg} ${posClass}`}
          />
          <span className={styles.thumbZoomPill} aria-hidden="true">
            {isEn ? "Zoom ⤢" : "放大 ⤢"}
          </span>
        </button>
      )}

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className={styles.lightboxOverlay}
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
          >
            <div className={styles.lightboxTopBar}>
              <span className={styles.lightboxTitle}>{alt}</span>
              <button
                type="button"
                className={styles.lightboxClose}
                onClick={(e) => {
                  e.stopPropagation();
                  handleClose();
                }}
              >
                {isEn ? "Close · ESC" : "关闭 · ESC"}
              </button>
            </div>
            <div className={styles.lightboxCanvas}>
              <img
                src={src}
                alt={alt}
                className={styles.lightboxImg}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
