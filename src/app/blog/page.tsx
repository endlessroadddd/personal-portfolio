import { TocPageLayout } from "@/components/PageToc";
import styles from "@/components/blog/blog.module.scss";
import { about, baseURL, blog, person } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { getPosts } from "@/utils/utils";
import { Meta, Schema } from "@once-ui-system/core";
import Link from "next/link";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: `${blog.title} – ${person.name}`,
    description: blog.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(blog.title)}`,
    path: blog.path,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function BlogPage() {
  const posts = getPosts(["src", "app", "blog", "posts"]);

  const getVisualThemeClass = (theme?: "dark" | "paper" | "cream") => {
    if (theme === "dark") return styles.visualDark;
    if (theme === "cream") return styles.visualCream;
    return styles.visualPaper;
  };

  return (
    <TocPageLayout
      heading="Blog 目录"
      items={posts.map((post) => ({
        id: post.slug,
        label: post.metadata.title.split(/[：:|｜]/)[0].trim(),
      }))}
    >
      <div className={styles.page}>
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        title={`${blog.title} – ${person.name}`}
        description={blog.description}
        path={blog.path}
        image={`/api/og/generate?title=${encodeURIComponent(blog.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <header className={styles.topNav}>
        <Link href="/" className={styles.backLink}>
          ← 返回首页
        </Link>
        <nav className={styles.navLinks} aria-label="Section links">
          <Link href="/about" className={styles.quietNavLink}>
            About Me
          </Link>
          <Link href="/about#Work%20Experience" className={styles.quietNavLink}>
            工作经历
          </Link>
          <Link href="/hackathons" className={styles.quietNavLink}>
            比赛经历
          </Link>
        </nav>
      </header>

      <section className={styles.indexHeader}>
        <span className={styles.monoMeta}>04 · Research &amp; growth notes</span>
        <h1 className={styles.indexTitle}>{blog.title}</h1>
        <p className={styles.indexLead}>{blog.description}</p>
      </section>

      <section className={styles.postList} aria-label="Selected articles and research reports">
        {posts.map((post, idx) => {
          const displayIndex = String(post.metadata.order ?? idx + 1).padStart(2, "0");
          const themeClass = getVisualThemeClass(post.metadata.visualTheme);

          return (
            <article key={post.slug} id={post.slug} className={styles.postRow}>
              <div className={styles.postInfo}>
                <div>
                  <div className={styles.postEyebrowRow}>
                    <span className={styles.monoIndex}>
                      {displayIndex} · {post.metadata.category || post.metadata.tag || "Research"}
                    </span>
                    {post.metadata.publishedAt && (
                      <span className={styles.monoMeta}>
                        {formatDate(post.metadata.publishedAt, false)}
                      </span>
                    )}
                  </div>

                  <Link href={`/blog/${post.slug}`} className={styles.postTitleLink}>
                    <h2 style={{ marginTop: "8px" }}>{post.metadata.title}</h2>
                  </Link>

                  {post.metadata.subtitle && (
                    <p className={styles.postSubtitle}>{post.metadata.subtitle}</p>
                  )}
                </div>

                <dl className={styles.specList}>
                  {post.metadata.focusArea && (
                    <div className={styles.specRow}>
                      <dt>核心议题</dt>
                      <dd>{post.metadata.focusArea}</dd>
                    </div>
                  )}
                </dl>

                <div className={styles.actionsRow}>
                  <Link href={`/blog/${post.slug}`} className={styles.primaryBtn}>
                    站内阅读全文 →
                  </Link>
                  {post.metadata.link && (
                    <a
                      href={post.metadata.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryLink}
                    >
                      {post.metadata.externalLinkLabel || "查看原文 ↗"}
                    </a>
                  )}
                </div>
              </div>

              {post.metadata.image && (
                <Link
                  href={`/blog/${post.slug}`}
                  className={`${styles.visualFrame} ${themeClass}`}
                  aria-label={`阅读：${post.metadata.title}`}
                >
                  <img
                    src={post.metadata.image}
                    alt={post.metadata.title}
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
