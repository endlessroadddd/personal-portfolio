"use client";

import Link from "next/link";
import type React from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { TocPageLayout } from "@/components/PageToc";
import { VideoPreviewPlayer } from "@/components/hackathons/VideoPreviewPlayer";
import styles from "@/components/hackathons/hackathons.module.scss";
import { useLocale } from "@/i18n/LocaleContext";
import { HACKATHON_CASES, hackathonsSection } from "@/resources/hackathons";
import { HACKATHON_CASES_EN, hackathonsSectionEn } from "@/resources/hackathons.en";

export function HackathonsIndexContent({ children }: { children?: React.ReactNode }) {
  const { isEn } = useLocale();
  const section = isEn ? hackathonsSectionEn : hackathonsSection;
  const cases = isEn ? HACKATHON_CASES_EN : HACKATHON_CASES;

  return (
    <TocPageLayout
      heading={isEn ? "Competitions" : "比赛经历"}
      items={cases.map((item) => ({
        id: item.slug,
        label: item.name,
      }))}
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
            <Link href="/blog" className={styles.quietNavLink}>
              Blog &amp; Notes
            </Link>
            <LanguageToggle />
          </nav>
        </header>

        <section className={styles.indexHeader}>
          <span className={styles.monoMeta}>Hackathons &amp; competitions</span>
          <h1 className={styles.indexTitle}>{section.title}</h1>
          <p className={styles.indexLead}>{section.description}</p>
        </section>

        <section className={styles.caseList} aria-label="Competition case studies">
          {cases.map((item) => {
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
                      <dt>{isEn ? "Event" : "项目赛事"}</dt>
                      <dd>{item.event}</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt>{isEn ? "Role" : "个人职责"}</dt>
                      <dd>{item.role}</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt>{item.awardSub}</dt>
                      <dd className={styles.specAward}>{item.awardTitle}</dd>
                    </div>
                  </dl>

                  <div className={styles.actionsRow}>
                    <Link href={`/hackathons/${item.slug}`} className={styles.primaryBtn}>
                      {isEn ? "View Case Study →" : "查看案例详情 →"}
                    </Link>
                    {item.showcaseUrl ? (
                      <a
                        href={item.showcaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.secondaryLink}
                      >
                        {item.showcaseLabel ?? (isEn ? "Official Showcase ↗" : "官方获奖记录 ↗")}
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
                    className={`${styles.caseMedia} ${isContain ? styles.caseMediaContain : ""}`}
                    aria-label={isEn ? `Open ${item.name} case study` : `查看 ${item.name} 项目详情`}
                  >
                    <img
                      src={item.cardVisual.src}
                      alt={item.cardVisual.alt}
                      className={isContain ? styles.caseMediaImgContain : styles.caseMediaImg}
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
