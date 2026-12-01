"use client";

import React, { useState } from "react";
import { social } from "@/resources";
import { iconLibrary } from "@/resources/icons";
import styles from "./SocialLinks.module.scss";

interface SocialLinksProps {
  variant?: "compact" | "pills" | "footer";
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ variant = "compact" }) => {
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const handleCopy = async (e: React.MouseEvent, name: string, text: string) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for non-HTTPS/restricted clipboard environments
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        // Ignore if blocked
      }
    }
    setCopiedName(name);
    window.setTimeout(() => {
      setCopiedName((prev) => (prev === name ? null : prev));
    }, 2200);
  };

  return (
    <div className={`${styles.wrap} ${styles[variant]}`}>
      {social.map((item) => {
        const IconComp = iconLibrary[item.icon];
        if (!IconComp) return null;

        const isCopied = copiedName === item.name;
        const title = item.copyText
          ? `${item.name}：${item.copyText}（点击复制）`
          : item.handle
            ? `${item.name} · ${item.handle}`
            : item.name;

        if (item.copyText) {
          return (
            <button
              key={item.name}
              type="button"
              className={`${styles.item} ${isCopied ? styles.copied : ""}`}
              title={title}
              aria-label={title}
              onClick={(e) => handleCopy(e, item.name, item.copyText!)}
            >
              <IconComp className={styles.icon} aria-hidden="true" />
              {variant === "pills" && <span>{isCopied ? "已复制 ✓" : item.name}</span>}
              {isCopied && (
                <span className={styles.microToast} role="status">
                  已复制 {item.copyText}
                </span>
              )}
            </button>
          );
        }

        const isMail = item.link.startsWith("mailto:");
        return (
          <a
            key={item.name}
            href={item.link || "#"}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
            className={styles.item}
            title={title}
            aria-label={title}
            onClick={(e) => e.stopPropagation()}
          >
            <IconComp className={styles.icon} aria-hidden="true" />
            {variant === "pills" && <span>{item.name}</span>}
          </a>
        );
      })}
    </div>
  );
};
