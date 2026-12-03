"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "@/i18n/LocaleContext";
import styles from "./about.module.scss";

const XHS_PROFILE_URL =
  "https://www.xiaohongshu.com/user/profile/61ef9922000000001000882c";
const XHS_ID = "endless_road139";

export function XiaohongshuStrip() {
  const { isEn } = useLocale();
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleClose = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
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
  }, [lightboxOpen, handleClose]);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(XHS_ID);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = XHS_ID;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        // Ignore clipboard fallback failures
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <div className={styles.xhsStrip} id="Xiaohongshu">
        <div className={styles.xhsInfo}>
          <span className={styles.xhsEyebrow}>XIAOHONGSHU · @FAELAN🦈</span>
          <h2 className={styles.xhsTitle}>
            {isEn ? "Xiaohongshu Content Creator" : "小红书内容创作者"}
          </h2>
          <p className={styles.xhsCopy}>
            {isEn
              ? "Publishing hands-on AI workflows, market insights & venture notes—validating content growth through organic community engagement."
              : "持续输出 AI 实战、Crypto 观察与创投笔记，用真实互动验证内容增长。"}
          </p>
          <div className={styles.xhsStats}>
            <span>
              <strong>1,654</strong>
              {isEn ? " Followers" : "粉丝"}
            </span>
            <span>
              <strong>5,700</strong>
              {isEn ? " Likes & Saves" : "赞藏"}
            </span>
            <span>
              <strong className={styles.xhsStatAccent}>3.45×</strong>
              {isEn ? " Engagement Ratio" : "赞藏粉比"}
            </span>
          </div>
          <div className={styles.xhsActions}>
            <a
              href={XHS_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.xhsVisitBtn}
            >
              {isEn ? "Visit Profile ↗" : "访问主页 ↗"}
            </a>
            <button
              type="button"
              onClick={handleCopyId}
              className={`${styles.xhsCopyBtn} ${copied ? styles.xhsCopyBtnDone : ""}`}
              aria-label={isEn ? `Copy Xiaohongshu ID ${XHS_ID}` : `复制小红书号 ${XHS_ID}`}
            >
              {copied
                ? isEn
                  ? `Copied ${XHS_ID} ✓`
                  : `已复制 ${XHS_ID} ✓`
                : isEn
                  ? `Copy ${XHS_ID}`
                  : `复制 ${XHS_ID}`}
            </button>
          </div>
        </div>

        <button
          type="button"
          className={styles.xhsMediaTrigger}
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(true);
          }}
          aria-label={
            isEn
              ? "Enlarge Xiaohongshu profile and notes wall screenshot"
              : "放大查看小红书主页与笔记墙原图"
          }
        >
          <div className={styles.xhsFusedCanvas}>
            <div className={styles.xhsProfilePane}>
              <img
                src="/images/about/xhs-profile.png"
                alt="Faelan Xiaohongshu profile (1,654 followers · 5,700 likes & saves)"
                className={styles.xhsProfileImg}
              />
            </div>
            <div className={styles.xhsNotesPane}>
              <img
                src="/images/about/xhs-notes.jpg"
                alt="Faelan Xiaohongshu notes wall"
                className={styles.xhsNotesImg}
              />
            </div>
          </div>
          <span className={styles.xhsZoomHint} aria-hidden="true">
            {isEn ? "Click to enlarge ⤢" : "点击查看大图 ⤢"}
          </span>
        </button>
      </div>

      {lightboxOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? "Faelan Xiaohongshu full preview" : "Faelan 小红书主页大图预览"}
            className={styles.xhsLightboxOverlay}
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
          >
            <div className={styles.xhsLightboxTopBar}>
              <span className={styles.xhsLightboxTitle}>
                {isEn
                  ? `Xiaohongshu · faelan🦈 (ID: ${XHS_ID})`
                  : `小红书 · faelan🦈（ID: ${XHS_ID}）`}
              </span>
              <div className={styles.xhsLightboxControls}>
                <a
                  href={XHS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.xhsLightboxLink}
                  onClick={(e) => e.stopPropagation()}
                >
                  {isEn ? "Open Profile ↗" : "前往小红书主页 ↗"}
                </a>
                <button
                  type="button"
                  className={styles.xhsLightboxClose}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClose();
                  }}
                  aria-label={isEn ? "Close preview" : "关闭大图预览"}
                >
                  {isEn ? "Close · ESC" : "关闭 · ESC"}
                </button>
              </div>
            </div>
            <div className={styles.xhsLightboxCanvas}>
              <div
                className={styles.xhsLightboxSheet}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.xhsLightboxHeaderImgWrap}>
                  <img
                    src="/images/about/xhs-profile.png"
                    alt="Faelan Xiaohongshu profile"
                    className={styles.xhsLightboxProfileImg}
                  />
                </div>
                <img
                  src="/images/about/xhs-notes.jpg"
                  alt="Faelan Xiaohongshu notes list"
                  className={styles.xhsLightboxNotesImg}
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
