"use client";

import Link from "next/link";
import type React from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { TocPageLayout } from "@/components/PageToc";
import styles from "@/components/blog/blog.module.scss";
import { useLocale } from "@/i18n/LocaleContext";
import { blog } from "@/resources";
import { BLOG_POSTS_EN, blogSectionEn } from "@/resources/blog.en";
import { formatDate } from "@/utils/formatDate";

export interface BlogListPost {
  slug: string;
  metadata: {
    title: string;
    subtitle?: string;
    summary: string;
    publishedAt: string;
    image?: string;
    tag?: string;
    order?: number;
    category?: string;
    focusArea?: string;
    link?: string;
    externalLinkLabel?: string;
    visualTheme?: "dark" | "paper" | "cream";
  };
}

export function BlogIndexContent({
  posts,
  children,
}: {
  posts: BlogListPost[];
  children?: React.ReactNode;
}) {
  const { isEn } = useLocale();

  const getVisualThemeClass = (theme?: "dark" | "paper" | "cream") => {
    if (theme === "dark") return styles.visualDark;
    if (theme === "cream") return styles.visualCream;
    return styles.visualPaper;
  };

  return (
    <TocPageLayout
      heading={isEn ? "Blog Index" : "Blog 目录"}
      items={posts.map((post) => {
        const en = BLOG_POSTS_EN[post.slug];
        return {
          id: post.slug,
          label:
            isEn && en
              ? en.tocLabel
              : post.metadata.title.split(/[：:|｜]/)[0].trim(),
        };
      })}
    >
      <div className={styles.page}>
        {children}

        <header className={styles.topNav}>
          <Link href="/" className={styles.backLink}>
            {isEn ? "← Back to Home" : "← 返回首页"}
          </Link>
          <nav className={styles.navLinks} aria-label="Section links">
            <Link href="/about" className={styles.quietNavLink}>
              About Me
            </Link>
            <Link href="/about#Work%20Experience" className={styles.quietNavLink}>
              {isEn ? "Experience" : "工作经历"}
            </Link>
            <Link href="/hackathons" className={styles.quietNavLink}>
              {isEn ? "Hackathons" : "比赛经历"}
            </Link>
            <LanguageToggle />
          </nav>
        </header>

        <section className={styles.indexHeader}>
          <span className={styles.monoMeta}>04 · Research &amp; growth notes</span>
          <h1 className={styles.indexTitle}>{isEn ? blogSectionEn.title : blog.title}</h1>
          <p className={styles.indexLead}>
            {isEn ? blogSectionEn.description : blog.description}
          </p>
        </section>

        <section className={styles.postList} aria-label="Selected articles and research reports">
          {posts.map((post, idx) => {
            const en = BLOG_POSTS_EN[post.slug];
            const displayIndex = String(post.metadata.order ?? idx + 1).padStart(2, "0");
            const themeClass = getVisualThemeClass(post.metadata.visualTheme);
            const title = isEn && en ? en.title : post.metadata.title;
            const subtitle = isEn && en ? en.subtitle : post.metadata.subtitle;
            const summary = isEn && en ? en.summary : post.metadata.summary;
            const category =
              isEn && en ? en.category : post.metadata.category || post.metadata.tag || "Research";
            const focusArea = isEn && en ? en.focusArea : post.metadata.focusArea;
            const isLocalFile = Boolean(post.metadata.link?.startsWith("/files/"));
            const externalLabel =
              isEn && en?.externalLinkLabel
                ? en.externalLinkLabel
                : isEn
                  ? "Read Original ↗"
                  : post.metadata.externalLinkLabel || "查看原文 ↗";

            return (
              <article key={post.slug} id={post.slug} className={styles.postRow}>
                <div className={styles.postInfo}>
                  <div>
                    <div className={styles.postEyebrowRow}>
                      <span className={styles.monoIndex}>
                        {displayIndex} · {category}
                      </span>
                      {post.metadata.publishedAt && (
                        <span className={styles.monoMeta}>
                          {formatDate(post.metadata.publishedAt, false)}
                        </span>
                      )}
                    </div>

                    <Link href={`/blog/${post.slug}`} className={styles.postTitleLink}>
                      <h2 style={{ marginTop: "8px" }}>{title}</h2>
                    </Link>

                    {subtitle && <p className={styles.postSubtitle}>{subtitle}</p>}
                  </div>

                  {summary && <p className={styles.postSummary}>{summary}</p>}

                  <dl className={styles.specList}>
                    {focusArea && (
                      <div className={styles.specRow}>
                        <dt>{isEn ? "Focus" : "核心议题"}</dt>
                        <dd>{focusArea}</dd>
                      </div>
                    )}
                  </dl>

                  <div className={styles.actionsRow}>
                    <Link href={`/blog/${post.slug}`} className={styles.primaryBtn}>
                      {isEn ? "Read Article →" : "站内阅读全文 →"}
                    </Link>
                    {post.metadata.link && (
                      <a
                        href={post.metadata.link}
                        target={isLocalFile ? undefined : "_blank"}
                        rel={isLocalFile ? undefined : "noopener noreferrer"}
                        download={isLocalFile ? true : undefined}
                        className={styles.secondaryLink}
                      >
                        {externalLabel}
                      </a>
                    )}
                  </div>
                </div>

                {post.metadata.image && (
                  <Link
                    href={`/blog/${post.slug}`}
                    className={`${styles.visualFrame} ${themeClass}`}
                    aria-label={isEn ? `Read: ${title}` : `阅读：${title}`}
                  >
                    <img
                      src={post.metadata.image}
                      alt={title}
                      className={styles.visualImg}
                    />
                  </Link>
                )}
              </article>
            );
          })}
        </section>
      </div>
    </TocPageLayout>
  );
}
