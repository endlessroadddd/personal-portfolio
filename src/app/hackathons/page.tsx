import { TocPageLayout } from "@/components/PageToc";
import { VideoPreviewPlayer } from "@/components/hackathons/VideoPreviewPlayer";
import styles from "@/components/hackathons/hackathons.module.scss";
import { about, baseURL, person } from "@/resources";
import { HACKATHON_CASES, hackathonsSection } from "@/resources/hackathons";
import { Meta, Schema } from "@once-ui-system/core";
import Link from "next/link";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: `${hackathonsSection.title} – ${person.name}`,
    description: hackathonsSection.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(hackathonsSection.title)}`,
    path: hackathonsSection.path,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function HackathonsPage() {
  return (
    <TocPageLayout
      heading="比赛经历"
      items={HACKATHON_CASES.map((item) => ({
        id: item.slug,
        label: item.name,
      }))}
    >
      <div className={styles.page}>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={hackathonsSection.path}
        title={`${hackathonsSection.title} – ${person.name}`}
        description={hackathonsSection.description}
        image={`/api/og/generate?title=${encodeURIComponent(hackathonsSection.title)}`}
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
          <Link href="/blog" className={styles.quietNavLink}>
            Blog &amp; Notes
          </Link>
        </nav>
      </header>

      <section className={styles.indexHeader}>
        <span className={styles.monoMeta}>Hackathons &amp; competitions</span>
        <h1 className={styles.indexTitle}>{hackathonsSection.title}</h1>
        <p className={styles.indexLead}>{hackathonsSection.description}</p>
      </section>

      <section className={styles.caseList} aria-label="Competition case studies">
        {HACKATHON_CASES.map((item) => {
          const isContain = item.cardVisual.fit === "contain";
          return (
            <article key={item.slug} id={item.slug} className={styles.caseCard}>
              <div className={styles.caseInfo}>
                <div className={styles.caseHeadingGroup}>
                  <Link href={`/hackathons/${item.slug}`} className={styles.caseTitleLink}>
                    <h2>{item.name}</h2>
                  </Link>
                  <p className={styles.caseSubtitle}>{item.cardSubtitle}</p>
                  <p className={styles.tagLine}>
                    {item.tags.map((tag, idx) => (
                      <span key={tag}>
                        {idx > 0 && <span className={styles.tagDot}>· </span>}
                        {tag}
                      </span>
                    ))}
                  </p>
                </div>

                <p className={styles.caseSummary}>{item.cardSummary}</p>

                <dl className={styles.specList}>
                  <div className={styles.specRow}>
                    <dt>项目赛事</dt>
                    <dd>{item.event}</dd>
                  </div>
                  <div className={styles.specRow}>
                    <dt>个人职责</dt>
                    <dd>{item.role}</dd>
                  </div>
                  <div className={styles.specRow}>
                    <dt>{item.awardSub}</dt>
                    <dd className={styles.specAward}>{item.awardTitle}</dd>
                  </div>
                </dl>

                <div className={styles.actionsRow}>
                  <Link href={`/hackathons/${item.slug}`} className={styles.primaryBtn}>
                    查看案例详情 →
                  </Link>
                  {item.showcaseUrl ? (
                    <a
                      href={item.showcaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryLink}
                    >
                      {item.showcaseLabel ?? "官方获奖记录 ↗"}
                    </a>
                  ) : item.secondaryAnchor ? (
                    <Link
                      href={`/hackathons/${item.slug}${item.secondaryAnchor.href}`}
                      className={styles.secondaryLink}
                    >
                      {item.secondaryAnchor.label}
                    </Link>
                  ) : null}
                  {item.secondaryExternalUrl && (
                    <a
                      href={item.secondaryExternalUrl.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryLink}
                    >
                      {item.secondaryExternalUrl.label}
                    </a>
                  )}
                </div>
              </div>

              {item.videoPreview ? (
                <VideoPreviewPlayer {...item.videoPreview} />
              ) : (
                <Link
                  href={`/hackathons/${item.slug}`}
                  className={`${styles.mediaFrame} ${isContain ? styles.mediaFrameMat : ""}`}
                >
                  <img
                    src={item.cardVisual.src}
                    alt={item.cardVisual.alt}
                    className={isContain ? styles.mediaImgContain : styles.mediaImg}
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
