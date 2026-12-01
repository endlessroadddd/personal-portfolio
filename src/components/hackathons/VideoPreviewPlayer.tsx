"use client";

import { useState } from "react";
import styles from "./hackathons.module.scss";

interface VideoPreviewPlayerProps {
  embedUrl: string;
  externalUrl: string;
  posterSrc: string;
  posterAlt: string;
  durationLabel?: string;
  captionLabel?: string;
}

export function VideoPreviewPlayer({
  embedUrl,
  externalUrl,
  posterSrc,
  posterAlt,
  durationLabel = "03:59",
  captionLabel = "点击直接播放产品演示",
}: VideoPreviewPlayerProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={styles.videoFrame}>
      {playing ? (
        <>
          <iframe
            src={embedUrl}
            title={posterAlt}
            className={styles.videoIframe}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div className={styles.videoActiveBar}>
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.videoExternalLink}
            >
              YouTube ↗
            </a>
            <button
              type="button"
              onClick={() => setPlaying(false)}
              className={styles.videoCollapseBtn}
            >
              收起
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className={styles.videoPosterBtn}
          aria-label={`${captionLabel}：${posterAlt}`}
        >
          <img src={posterSrc} alt={posterAlt} className={styles.videoPosterImg} />
          <span className={styles.videoScrim} aria-hidden="true" />
          <span className={styles.videoPlayDisc} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5-11-6.5z" />
            </svg>
          </span>
          <span className={styles.videoMetaBar} aria-hidden="true">
            <span className={styles.videoMetaLabel}>{captionLabel}</span>
            <span className={styles.videoDuration}>{durationLabel}</span>
          </span>
        </button>
      )}
    </div>
  );
}
