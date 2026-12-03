"use client";

import { person, social } from "@/resources";
import Link from "next/link";
import type React from "react";
import { useState } from "react";
import styles from "./FloatingHub.module.scss";

interface FilmPillar {
  id: string;
  index: string;
  badge: string;
  title: string;
  description: string;
  metaLeft: string;
  metaRight: string;
  href: string;
  image: string;
  imagePosition?: string;
}

const PILLARS: FilmPillar[] = [
  {
    id: "about",
    index: "01",
    badge: "PROFILE ↗",
    title: "About Me",
    description: "个人轨迹、核心能力支点与联系方式",
    metaLeft: "04 大数据 · 深圳 & 清远",
    metaRight: "查看个人简介 →",
    href: "/about",
    image: "/images/about-me-picture.jpg",
    imagePosition: "center 18%",
  },
  {
    id: "experience",
    index: "02",
    badge: "EXPERIENCE ↗",
    title: "工作经历",
    description: "交易所、互联网大厂、AI 孵化器增长实战，以及 SZTU 链协从 0-1 创立与生态建设",
    metaLeft: "MEXC · BingX · 网易 · SZTU 链协",
    metaRight: "查看经历与详情 →",
    href: "/about#Work%20Experience",
    image: "/images/hackathons/ethglobal-pitch.jpg",
    imagePosition: "76% 34%",
  },
  {
    id: "hackathons",
    index: "03",
    badge: "03 CASES ↗",
    title: "黑客松及比赛经历",
    description:
      "ScrollX (ETHGlobal 专项奖) · AI 陪伴硬件调研 (正大杯国三) · Swaplus 智能清结算合约研发",
    metaLeft: "ETHGlobal · 正大杯 · Solidity",
    metaRight: "进入查看案例 →",
    href: "/hackathons",
    image: "/images/hackathons/hackathon-home-cover.jpg",
    imagePosition: "center 42%",
  },
  {
    id: "blog",
    index: "04",
    badge: "04 ESSAYS ↗",
    title: "Blog & Notes",
    description: "PMF 增长节奏、用户生命周期调研与 BTCFi 深度研报",
    metaLeft: "PMF · 生命周期 · BTCFi",
    metaRight: "阅读全部文章 →",
    href: "/blog",
    image: "/images/blog/yala-architecture-cover.jpg",
    imagePosition: "center 48%",
  },
];

export const FloatingHub = () => {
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
          <p className={styles.monoTag}>BIG DATA · AI × CRYPTO × 跨境电商</p>
          <h1 className={styles.heroTitle}>
            {person.firstName} <span>— AI, Growth &amp; Markets.</span>
          </h1>
        </div>

        <div className={styles.heroRight}>
          <nav className={styles.socialRow} aria-label="Social links">
            {social.map((item) => {
              const displayLabel =
                item.name === "谷歌邮箱"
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
                    title={`点击复制 ${item.copyText}`}
                  >
                    {isCopied ? `已复制 ${item.copyText}` : displayLabel}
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
                alt={pillar.title}
                className={styles.pillarBg}
                style={pillar.imagePosition ? { objectPosition: pillar.imagePosition } : undefined}
              />
              <div className={styles.pillarScrim} aria-hidden="true" />

              <div className={styles.pillarTop}>
                <span>{pillar.index}</span>
                <span>{pillar.badge}</span>
              </div>

              <div className={styles.pillarBottom}>
                <h2>{pillar.title}</h2>
                <p>{pillar.description}</p>
                <div className={styles.pillarMeta}>
                  <span>{pillar.metaLeft}</span>
                  <span>{pillar.metaRight}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <footer className={styles.footBar}>
        <span>© {new Date().getFullYear()} {person.name}</span>
        <span>SHENZHEN · QINGYUAN</span>
      </footer>
    </section>
  );
};
