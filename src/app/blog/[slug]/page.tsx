import { CustomMDX, ScrollToHash } from "@/components";
import styles from "@/components/blog/blog.module.scss";
import { LightboxMedia } from "@/components/hackathons/LightboxMedia";
import { about, baseURL, blog, person } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { canViewPath } from "@/utils/pageAccessServer";
import { getPosts } from "@/utils/utils";
import { Meta, Schema } from "@once-ui-system/core";
import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "blog", "posts"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "blog", "posts"]);
  const post = posts.find((p) => p.slug === slugPath);

  if (!post) return {};

  const metadata = Meta.generate({
    title: `${post.metadata.title} – ${person.name}`,
    description: post.metadata.summary,
    baseURL: baseURL,
    image: post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`,
    path: `${blog.path}/${post.slug}`,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const allPosts = getPosts(["src", "app", "blog", "posts"]);
  const currentIdx = allPosts.findIndex((p) => p.slug === slugPath);
  const post = currentIdx >= 0 ? allPosts[currentIdx] : undefined;

  if (!post) {
    notFound();
  }

  if (!(await canViewPath(`${blog.path}/${post.slug}`))) {
    return null;
  }

  const prevPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null;
  const nextPost = currentIdx < allPosts.length - 1 ? allPosts[currentIdx + 1] : null;
  const displayIndex = String(post.metadata.order ?? currentIdx + 1).padStart(2, "0");

  const getVisualThemeClass = (theme?: "dark" | "paper" | "cream") => {
    if (theme === "dark") return styles.visualDark;
    if (theme === "cream") return styles.visualCream;
    return styles.visualPaper;
  };

  return (
    <div className={styles.page}>
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${blog.path}/${post.slug}`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={
          post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
        }
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <header className={styles.topNav}>
        <Link href="/blog" className={styles.backLink}>
          ← 返回文章列表
        </Link>
        <nav className={styles.navLinks} aria-label="Article navigation">
          <Link href="/" className={styles.quietNavLink}>
            首页
          </Link>
          {post.metadata.link && (
            <a
              href={post.metadata.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quietNavLink}
            >
              {post.metadata.externalLinkLabel || "查看原文 ↗"}
            </a>
          )}
        </nav>
      </header>

      {/* First-Screen Executive Hero: Pyramid Summary + Takeaways + Original Cover/Diagram */}
      <section className={`${styles.panel} ${styles.heroSection}`}>
        <div className={styles.heroCopy}>
          <div className={styles.heroEyebrowRow}>
            <span className={styles.monoIndex}>
              {displayIndex} · {post.metadata.category || post.metadata.tag || "Article"}
            </span>
            {post.metadata.publishedAt && (
              <span className={styles.monoMeta}>
                {formatDate(post.metadata.publishedAt, false)}
              </span>
            )}
          </div>
          <h1 className={styles.heroTitle}>{post.metadata.title}</h1>
          {post.metadata.subtitle && (
            <p className={styles.heroSubtitle}>{post.metadata.subtitle}</p>
          )}
        </div>

        <div className={styles.heroMetaBar}>
          <div className={styles.heroMetaItems}>
            <div className={styles.heroMetaItem}>
              <span>作者</span>
              <strong>{person.name}</strong>
            </div>
            {post.metadata.focusArea && (
              <div className={styles.heroMetaItem}>
                <span>核心议题</span>
                <strong>{post.metadata.focusArea}</strong>
              </div>
            )}
            {post.metadata.sourceLabel && (
              <div className={styles.heroMetaItem}>
                <span>来源说明</span>
                <strong>{post.metadata.sourceLabel}</strong>
              </div>
            )}
          </div>

          {post.metadata.link && (
            <a
              href={post.metadata.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryLink}
            >
              {post.metadata.externalLinkLabel || "阅读原始发布链接 ↗"}
            </a>
          )}
        </div>

        <div className={styles.executiveBlock}>
          <p className={styles.executiveSummary}>{post.metadata.summary}</p>

          {post.metadata.takeaways && post.metadata.takeaways.length > 0 && (
            <div className={styles.conclusionStrip}>
              {post.metadata.takeaways.map((item) => (
                <div key={item.index} className={styles.conclusionCol}>
                  <span className={styles.monoIndex}>{item.index}</span>
                  <h2 className={styles.conclusionHeading}>{item.title}</h2>
                  <p className={styles.conclusionBody}>{item.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {post.metadata.image && (
          <LightboxMedia
            src={post.metadata.image}
            alt={post.metadata.title}
            label={post.metadata.title}
            frameClassName={`${styles.heroDiagramFrame} ${getVisualThemeClass(post.metadata.visualTheme)}`}
            imgClassName={styles.heroDiagramImg}
          />
        )}
      </section>

      {/* Main Long-Form Editorial Body */}
      <article className={styles.panel}>
        <div className={`${styles.proseWrap} ${styles.prose}`}>
          <CustomMDX source={post.content} />
        </div>
      </article>

      {/* Prev / Next Sequential Reading Ledger */}
      {(prevPost || nextPost) && (
        <nav className={styles.bottomPager} aria-label="Previous and next articles">
          {prevPost ? (
            <Link href={`/blog/${prevPost.slug}`} className={styles.pagerCard}>
              <span className={styles.monoMeta}>← 上一篇</span>
              <strong>{prevPost.metadata.title}</strong>
            </Link>
          ) : (
            <div />
          )}
          {nextPost ? (
            <Link href={`/blog/${nextPost.slug}`} className={`${styles.pagerCard} ${styles.pagerNext}`}>
              <span className={styles.monoMeta}>下一篇 →</span>
              <strong>{nextPost.metadata.title}</strong>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      )}

      <ScrollToHash />
    </div>
  );
}
