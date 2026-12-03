"use client";

import { LanguageToggle } from "@/components/LanguageToggle";
import { useLocale } from "@/i18n/LocaleContext";
import { person, social } from "@/resources";
import Link from "next/link";
import type React from "react";
import { useState } from "react";
import styles from "./FloatingHub.module.scss";

interface FilmPillar {
  id: string;
  index: string;
  badge: string;
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  metaLeft: { zh: string; en: string };
  metaRight: { zh: string; en: string };
  href: string;
  image: string;
  imagePosition?: string;
}

const PILLARS: FilmPillar[] = [
  {
    id: "about",
    index: "01",
    badge: "PROFILE ↗",
    title: { zh: "About Me", en: "About Me" },
    description: {
      zh: "个人轨迹、核心能力支点与联系方式",
      en: "Background, core capabilities & direct contact",
    },
    metaLeft: {
      zh: "04 大数据 · 深圳 & 清远",
      en: "Big Data '04 · Shenzhen",
    },
    metaRight: {
      zh: "查看个人简介 →",
      en: "View Profile →",
    },
    href: "/about",
    image: "/images/about-me-picture.jpg",
    imagePosition: "center 18%",
  },
  {
    id: "experience",
    index: "02",
    badge: "EXPERIENCE ↗",
    title: { zh: "工作经历", en: "Work Experience" },
    description: {
      zh: "交易所、互联网大厂、AI 孵化器增长实战，以及 SZTU 链协从 0-1 创立与生态建设",
      en: "Growth execution across global exchanges, NetEase & AI incubators, plus founding SZTUBA 0→1",
    },
    metaLeft: {
      zh: "MEXC · BingX · 网易 · SZTU 链协",
      en: "MEXC · BingX · NetEase · SZTUBA",
    },
    metaRight: {
      zh: "查看经历与详情 →",
      en: "View Experience →",
    },
    href: "/about#Work%20Experience",
    image: "/images/hackathons/ethglobal-pitch.jpg",
    imagePosition: "76% 34%",
  },
  {
    id: "hackathons",
    index: "03",
    badge: "03 CASES ↗",
    title: { zh: "黑客松及比赛经历", en: "Hackathons & Awards" },
    description: {
      zh: "ScrollX (ETHGlobal 专项奖) · AI 陪伴硬件调研 (正大杯国三) · Swaplus 智能清结算合约研发",
      en: "ScrollX (ETHGlobal Prize) · AI Companion Research (National 3rd Prize) · Swaplus Multi-Asset Clearing",
    },
    metaLeft: {
      zh: "ETHGlobal · 正大杯 · Solidity",
      en: "ETHGlobal · National Award · Solidity",
    },
    metaRight: {
      zh: "进入查看案例 →",
      en: "Explore Cases →",
    },
    href: "/hackathons",
    image: "/images/hackathons/hackathon-home-cover.jpg",
    imagePosition: "center 42%",
  },
  {
    id: "blog",
    index: "04",
    badge: "05 ESSAYS ↗",
    title: { zh: "Blog & Notes", en: "Blog & Notes" },
    description: {
      zh: "PMF 增长节奏、用户生命周期调研、跨境支付卡增长方案与 BTCFi 深度研报",
      en: "PMF growth cadence, user lifecycle segmentation, crypto card growth & BTCFi research",
    },
    metaLeft: {
      zh: "PMF · 生命周期 · 支付增长 · BTCFi",
      en: "PMF · Lifecycle · Card Growth · BTCFi",
    },
    metaRight: {
      zh: "阅读全部文章 →",
      en: "Read Essays →",
    },
    href: "/blog",
    image: "/images/blog/yala-architecture-cover.jpg",
    imagePosition: "center 48%",
  },
];

const SOCIAL_EN_MAP: Record<string, string> = {
  微信: "WeChat",
  谷歌邮箱: "Gmail",
  小红书: "Xiaohongshu",
  推特: "X (@0xFaelan)",
  GitHub: "GitHub",
};

export const FloatingHub = () => {
  const { locale, isEn } = useLocale();
  const [activeId, setActiveId] = useState<string>("hackathons");
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = async (e: React.MouseEvent, name: string, text: string) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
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
        // ignore clipboard fallback errors
      }
    }
    setCopiedLabel(name);
    window.setTimeout(() => {
      setCopiedLabel((prev) => (prev === name ? null : prev));
    }, 2000);
  };

  return (
    <section
      data-home-cinematic="true"
      className={styles.stage}
      aria-label={`${person.firstName} Portfolio`}
    >
      {/* Top Cinematic Header */}
      <header className={styles.topHeader}>
        <div className={styles.heroLeft}>
          <div className={styles.eyebrowBar}>
            <p className={styles.monoTag}>
              {isEn
                ? "BIG DATA · AI × CRYPTO × CROSS-BORDER"
                : "BIG DATA · AI × CRYPTO × 跨境电商"}
            </p>
            <div className={styles.mobileLangSlot}>
              <LanguageToggle />
            </div>
          </div>
          <h1 className={styles.heroTitle}>
            {person.firstName} <span>— AI, Growth &amp; Markets.</span>
          </h1>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.desktopLangSlot}>
            <LanguageToggle />
          </div>

          <nav className={styles.socialRow} aria-label={isEn ? "Social links" : "社交链接"}>
            {social.map((item) => {
              const displayLabel = isEn
                ? (SOCIAL_EN_MAP[item.name] ?? item.name)
                : item.name === "谷歌邮箱"
                  ? "Gmail"
                  : item.name === "推特"
                    ? "X (@0xFaelan)"
                    : item.name;

              if (item.copyText) {
                const isCopied = copiedLabel === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={(e) => handleCopy(e, item.name, item.copyText!)}
                    className={styles.socialBtn}
                    title={
                      isEn ? `Click to copy ${item.copyText}` : `点击复制 ${item.copyText}`
                    }
                  >
                    {isCopied
                      ? isEn
                        ? `Copied ${item.copyText}`
                        : `已复制 ${item.copyText}`
                      : displayLabel}
                  </button>
                );
              }

              return (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  {displayLabel}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* 4-Column Interactive Expanding Filmstrip Pillars with Curved Corners */}
      <div className={styles.pillars} role="list">
        {PILLARS.map((pillar) => {
          const isExpanded = activeId === pillar.id;
          return (
            <Link
              key={pillar.id}
              href={pillar.href}
              role="listitem"
              onMouseEnter={() => setActiveId(pillar.id)}
              onFocus={() => setActiveId(pillar.id)}
              className={`${styles.pillar} ${isExpanded ? styles.expanded : ""}`}
            >
              <img
                src={pillar.image}
                alt={pillar.title[locale]}
                className={styles.pillarBg}
                style={pillar.imagePosition ? { objectPosition: pillar.imagePosition } : undefined}
              />
              <div className={styles.pillarScrim} aria-hidden="true" />

              <div className={styles.pillarTop}>
                <span>{pillar.index}</span>
                <span>{pillar.badge}</span>
              </div>

              <div className={styles.pillarBottom}>
                <h2>{pillar.title[locale]}</h2>
                <p>{pillar.description[locale]}</p>
                <div className={styles.pillarMeta}>
                  <span>{pillar.metaLeft[locale]}</span>
                  <span>{pillar.metaRight[locale]}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <footer className={styles.footBar}>
        <span>
          © {new Date().getFullYear()} {person.name}
        </span>
        <span>SHENZHEN · QINGYUAN</span>
      </footer>
    </section>
  );
};
