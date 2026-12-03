"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "@/i18n/LocaleContext";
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

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className={`${styles.zoomTrigger} ${frameClassName ?? ""}`}
        aria-label={isEn ? `Zoom image: ${label ?? alt}` : `放大查看：${label ?? alt}`}
      >
        <img src={src} alt={alt} className={imgClassName ?? styles.mediaImg} />
        <span className={styles.zoomBadge} aria-hidden="true">
          {isEn ? "Zoom" : "点击放大"}
        </span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={label ?? alt}
            className={styles.lightboxOverlay}
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
          >
            <div className={styles.lightboxTopBar}>
              <span className={styles.lightboxTitle}>{label ?? alt}</span>
              <button
                type="button"
                className={styles.lightboxClose}
                onClick={(e) => {
                  e.stopPropagation();
                  handleClose();
                }}
                aria-label={isEn ? "Close image preview" : "关闭大图预览"}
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
