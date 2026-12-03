"use client";

import React from "react";
import { type Locale, useLocale } from "@/i18n/LocaleContext";
import styles from "./LanguageToggle.module.scss";

interface LanguageToggleProps {
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ className }) => {
  const { locale, setLocale, toggleLocale } = useLocale();

  const handleSegmentClick = (target: Locale) => {
    if (locale === target) {
      // Allow single-click muscle memory anywhere on the capsule to flip language
      toggleLocale();
    } else {
      setLocale(target);
    }
  };

  return (
    <div
      role="group"
      aria-label={locale === "en" ? "Switch site language" : "切换网站语言"}
      className={`${styles.capsule} ${className ?? ""}`}
      data-active={locale}
    >
      <span
        className={`${styles.thumb} ${locale === "en" ? styles.thumbEn : ""}`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => handleSegmentClick("zh")}
        aria-pressed={locale === "zh"}
        title={locale === "zh" ? "Switch to English" : "切换为中文"}
        className={`${styles.segment} ${locale === "zh" ? styles.active : ""}`}
      >
        中
      </button>
      <button
        type="button"
        onClick={() => handleSegmentClick("en")}
        aria-pressed={locale === "en"}
        title={locale === "en" ? "切换为中文" : "Switch to English"}
        className={`${styles.segment} ${styles.segmentEn} ${locale === "en" ? styles.active : ""}`}
      >
        EN
      </button>
    </div>
  );
};
