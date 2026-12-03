"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/LocaleContext";
import styles from "./PageToc.module.scss";

export interface TocItem {
  id: string;
  label: string;
}

interface TocPageLayoutProps {
  items: TocItem[];
  heading?: string;
  children: React.ReactNode;
}

const DEFAULT_WIDTH = 176;
const MIN_WIDTH = 112;
const MAX_WIDTH = 320;
const STORAGE_KEY = "portfolio_toc_width";

export const TocPageLayout: React.FC<TocPageLayoutProps> = ({
  items,
  heading,
  children,
}) => {
  const { isEn } = useLocale();
  const resolvedHeading = heading ?? (isEn ? "Contents" : "目录");
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [sidebarWidth, setSidebarWidth] = useState<number>(DEFAULT_WIDTH);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; width: number } | null>(null);

  // Restore persisted width on client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed >= MIN_WIDTH && parsed <= MAX_WIDTH) {
          setSidebarWidth(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Scroll spy
  useEffect(() => {
    if (!items.length) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-12% 0px -68% 0px",
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  // Drag resize handlers
  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!dragStartRef.current) return;
      const delta = e.clientX - dragStartRef.current.x;
      const next = Math.min(
        MAX_WIDTH,
        Math.max(MIN_WIDTH, dragStartRef.current.width + delta),
      );
      setSidebarWidth(next);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      dragStartRef.current = null;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging]);

  // Persist width after drag ends
  useEffect(() => {
    if (isDragging) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(Math.round(sidebarWidth)));
    } catch {
      // Ignore storage errors
    }
  }, [sidebarWidth, isDragging]);

  const handleResizeStart = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragStartRef.current = { x: e.clientX, width: sidebarWidth };
    setIsDragging(true);
  };

  const handleResetWidth = () => {
    setSidebarWidth(DEFAULT_WIDTH);
  };

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    const top = el.getBoundingClientRect().top + window.scrollY - 28;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div
      className={styles.layout}
      style={{ ["--toc-width" as string]: `${sidebarWidth}px` }}
    >
      {items.length > 0 && (
        <aside className={styles.sidebar} aria-label={isEn ? "Page table of contents" : "页面目录"}>
          <div className={styles.stickyInner}>
            <div className={styles.headingRow}>
              <span className={styles.heading}>{resolvedHeading}</span>
              <span className={styles.count}>
                {String(items.length).padStart(2, "0")}
              </span>
            </div>

            <nav className={styles.nav}>
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleClick(item.id)}
                    className={`${styles.item} ${isActive ? styles.active : ""}`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <span className={styles.dash} aria-hidden="true" />
                    <span className={styles.label}>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div
              role="separator"
              aria-orientation="vertical"
              aria-label={
                isEn
                  ? "Drag horizontally to resize sidebar (double-click to reset)"
                  : "左右拖动调整目录宽幅（双击恢复默认）"
              }
              title={
                isEn
                  ? "Drag to resize sidebar (double-click to reset)"
                  : "左右拖动调整目录宽度（双击恢复默认）"
              }
              onPointerDown={handleResizeStart}
              onDoubleClick={handleResetWidth}
              className={`${styles.resizer} ${isDragging ? styles.resizing : ""}`}
            >
              <span className={styles.resizerLine} aria-hidden="true" />
            </div>
          </div>
        </aside>
      )}

      <div className={styles.content}>{children}</div>
    </div>
  );
};
