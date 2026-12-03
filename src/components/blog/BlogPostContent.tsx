"use client";

import Link from "next/link";
import type React from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import styles from "@/components/blog/blog.module.scss";
import { LightboxMedia } from "@/components/hackathons/LightboxMedia";
import { useLocale } from "@/i18n/LocaleContext";
import { person } from "@/resources";
import { BLOG_POSTS_EN } from "@/resources/blog.en";
import { formatDate } from "@/utils/formatDate";

interface BlogPostDetailMeta {
  slug: string;
  displayIndex: string;
  title: string;
  subtitle?: string;
  summary: string;
  publishedAt?: string;
  image?: string;
  tag?: string;
  category?: string;
  focusArea?: string;
  sourceLabel?: string;
  link?: string;
  externalLinkLabel?: string;
  visualTheme?: "dark" | "paper" | "cream";
  takeaways?: {
    index: string;
    title: string;
    body: string;
  }[];
}

interface AdjacentPost {
  slug: string;
  title: string;
}

export function BlogPostContent({
  post,
  prevPost,
  nextPost,
  schemaNode,
  mdxBody,
}: {
  post: BlogPostDetailMeta;
  prevPost: AdjacentPost | null;
  nextPost: AdjacentPost | null;
  schemaNode?: React.ReactNode;
  mdxBody: React.ReactNode;
}) {
  const { isEn } = useLocale();
  const en = BLOG_POSTS_EN[post.slug];

  const title = isEn && en ? en.title : post.title;
  const subtitle = isEn && en ? en.subtitle : post.subtitle;
  const category = isEn && en ? en.category : post.category || post.tag || "Article";
  const focusArea = isEn && en ? en.focusArea : post.focusArea;
  const sourceLabel = isEn && en ? en.sourceLabel : post.sourceLabel;
  const summary = isEn && en ? en.summary : post.summary;
  const takeaways = isEn && en ? en.takeaways : post.takeaways;
  const isLocalFile = Boolean(post.link?.startsWith("/files/"));
  const externalLabel =
    isEn && en?.externalLinkLabel
      ? en.externalLinkLabel
      : isEn
        ? "Read Original Link ↗"
        : post.externalLinkLabel || "查看原文 ↗";

  const prevTitle = prevPost
    ? isEn && BLOG_POSTS_EN[prevPost.slug]
      ? BLOG_POSTS_EN[prevPost.slug].title
      : prevPost.title
    : "";
  const nextTitle = nextPost
    ? isEn && BLOG_POSTS_EN[nextPost.slug]
      ? BLOG_POSTS_EN[nextPost.slug].title
      : nextPost.title
    : "";

  const getVisualThemeClass = (theme?: "dark" | "paper" | "cream") => {
    if (theme === "dark") return styles.visualDark;
    if (theme === "cream") return styles.visualCream;
    return styles.visualPaper;
  };

  return (
    <div className={styles.page}>
      {schemaNode}

      <header className={styles.topNav}>
        <Link href="/blog" className={styles.backLink}>
          {isEn ? "← Back to Blog" : "← 返回文章列表"}
        </Link>
        <nav className={styles.navLinks} aria-label="Article navigation">
          <Link href="/" className={styles.quietNavLink}>
            {isEn ? "Home" : "首页"}
          </Link>
          {post.link && (
            <a
              href={post.link}
              target={isLocalFile ? undefined : "_blank"}
              rel={isLocalFile ? undefined : "noopener noreferrer"}
              download={isLocalFile ? true : undefined}
              className={styles.quietNavLink}
            >
              {externalLabel}
            </a>
          )}
          <LanguageToggle />
        </nav>
      </header>

      {/* First-Screen Executive Hero: Pyramid Summary + Takeaways + Original Cover/Diagram */}
      <section className={`${styles.panel} ${styles.heroSection}`}>
        <div className={styles.heroCopy}>
          <div className={styles.heroEyebrowRow}>
            <span className={styles.monoIndex}>
              {post.displayIndex} · {category}
            </span>
            {post.publishedAt && (
              <span className={styles.monoMeta}>{formatDate(post.publishedAt, false)}</span>
            )}
          </div>
          <h1 className={styles.heroTitle}>{title}</h1>
          {subtitle && <p className={styles.heroSubtitle}>{subtitle}</p>}
        </div>

        <div className={styles.heroMetaBar}>
          <div className={styles.heroMetaItems}>
            <div className={styles.heroMetaItem}>
              <span>{isEn ? "Author" : "作者"}</span>
              <strong>{person.name}</strong>
            </div>
            {focusArea && (
              <div className={styles.heroMetaItem}>
                <span>{isEn ? "Focus" : "核心议题"}</span>
                <strong>{focusArea}</strong>
              </div>
            )}
            {sourceLabel && (
              <div className={styles.heroMetaItem}>
                <span>{isEn ? "Source" : "来源说明"}</span>
                <strong>{sourceLabel}</strong>
              </div>
            )}
          </div>

          {post.link && (
            <a
              href={post.link}
              target={isLocalFile ? undefined : "_blank"}
              rel={isLocalFile ? undefined : "noopener noreferrer"}
              download={isLocalFile ? true : undefined}
              className={styles.secondaryLink}
            >
              {isEn
                ? en?.externalLinkLabel || "Read Original Publication ↗"
                : post.externalLinkLabel || "阅读原始发布链接 ↗"}
            </a>
          )}
        </div>

        <div className={styles.executiveBlock}>
          <p className={styles.executiveSummary}>{summary}</p>

          {takeaways && takeaways.length > 0 && (
            <div className={styles.conclusionStrip}>
              {takeaways.map((item) => (
                <div key={item.index} className={styles.conclusionCol}>
                  <span className={styles.monoIndex}>{item.index}</span>
                  <h2 className={styles.conclusionHeading}>{item.title}</h2>
                  <p className={styles.conclusionBody}>{item.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {post.image && (
          <LightboxMedia
            src={post.image}
            alt={title}
            label={title}
            frameClassName={`${styles.heroDiagramFrame} ${getVisualThemeClass(post.visualTheme)}`}
            imgClassName={styles.heroDiagramImg}
          />
        )}
      </section>

      {/* Main Long-Form Editorial Body (Original Chinese prose preserved) */}
      <article className={styles.panel}>
        {isEn && (
          <p
            style={{
              margin: "0 auto 24px",
              maxWidth: "740px",
              paddingBottom: "14px",
              borderBottom: "1px solid rgba(17, 17, 17, 0.08)",
              fontSize: "12.5px",
              color: "#71717a",
              letterSpacing: "0.01em",
            }}
          >
            Executive summary &amp; key takeaways above are translated into English; full long-form
            research prose below is preserved in original Chinese.
          </p>
        )}
        <div className={`${styles.proseWrap} ${styles.prose}`}>{mdxBody}</div>
      </article>

      {/* Prev / Next Sequential Reading Ledger */}
      {(prevPost || nextPost) && (
        <nav className={styles.bottomPager} aria-label="Previous and next articles">
          {prevPost ? (
            <Link href={`/blog/${prevPost.slug}`} className={styles.pagerCard}>
              <span className={styles.monoMeta}>{isEn ? "← Previous" : "← 上一篇"}</span>
              <strong>{prevTitle}</strong>
            </Link>
          ) : (
            <div />
          )}
          {nextPost ? (
            <Link
              href={`/blog/${nextPost.slug}`}
              className={`${styles.pagerCard} ${styles.pagerNext}`}
            >
              <span className={styles.monoMeta}>{isEn ? "Next →" : "下一篇 →"}</span>
              <strong>{nextTitle}</strong>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      )}
    </div>
  );
}
