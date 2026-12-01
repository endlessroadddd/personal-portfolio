import Link from "next/link";
import { Media, Meta, Row, Schema, Tag } from "@once-ui-system/core";
import { baseURL, about, person } from "@/resources";
import { SocialLinks } from "@/components/SocialLinks";
import { XiaohongshuStrip } from "@/components/about/XiaohongshuStrip";
import { TocPageLayout } from "@/components/PageToc";
import styles from "@/components/about/about.module.scss";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function About() {
  return (
    <TocPageLayout
      heading="About Me"
      items={[
        { id: about.intro.title, label: "关于我" },
        { id: "social-media", label: "自媒体经历" },
        { id: about.work.title, label: "工作经历" },
      ]}
    >
      <div className="b-section-page">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* 01 / ABOUT ME Hero Card — left portrait + meta + socials aligned flush with right bio */}
      <section className="b-card-surface b-surface-hero" id={about.intro.title}>
        <div className="b-inner-wrap">
          <div className="b-section-nav-row">
            <Link href="/" className="b-ghost-pill">
              &lt;- Home
            </Link>
            <div className="b-section-pills">
              <a href="#Work Experience" className="b-ghost-pill">
                工作经历 ↓
              </a>
              <Link href="/hackathons" className="b-ghost-pill">
                比赛经历 ↗
              </Link>
              <Link href="/blog" className="b-ghost-pill">
                Blog &amp; Notes ↗
              </Link>
            </div>
          </div>

          <div className={styles.heroGrid}>
            {about.avatar.display && (
              <div className={styles.profileCol}>
                <div className={styles.portraitFrame}>
                  <img src={person.avatar} alt={person.name} className={styles.portraitImg} />
                </div>
                <p className={styles.profileMeta}>04 | 大数据专业｜base 深圳&amp;清远</p>
                <div className={styles.profileSocials}>
                  <SocialLinks variant="pills" />
                </div>
              </div>
            )}

            <div className={styles.introCol}>
              <div className={styles.introTop}>
                <span className="b-index-label">01 / ABOUT ME</span>
                <h1 className="b-display-title">{person.name}</h1>

                {about.intro.display && (
                  <div className={styles.bioCard}>
                    <p className={`${styles.bioLine} ${styles.bioHighlight}`}>
                      AI x Crypto x 跨境电商 | intj 庚金
                    </p>
                    <p className={styles.bioLine}>
                      hobbies：户外 🥾 / 健身🏋️ / 吃美食🍴 / 旅游🌍 / 各种球类运动
                    </p>
                    <p className={styles.bioLine}>AI+MKT自媒体创作中，价格行为学 学习者</p>
                    <p className={styles.bioLine}>对增长数据分析，AI 很感兴趣</p>
                  </div>
                )}
              </div>

              {/* intro bio card */}
            </div>
          </div>

          <div id="social-media">
            <XiaohongshuStrip />
          </div>
        </div>
      </section>

      {/* 01.1 / WORK EXPERIENCE */}
      {about.work.display && (
        <section className="b-card-surface" id={about.work.title}>
          <div className="b-inner-wrap">
            <span className="b-index-label">01.1 / EXPERIENCE</span>
            <h2 className="b-display-title">{about.work.title}</h2>

            {(
              about.work.groups ?? [
                {
                  year: about.work.year ?? "",
                  experiences: about.work.experiences,
                },
              ]
            ).map((group) => (
              <div key={group.year || "default"} className={styles.expYearGroup}>
                {group.year && (
                  <div className={styles.expYear}>
                    <span>{group.year}</span>
                    <span className={styles.expYearDash} aria-hidden="true" />
                  </div>
                )}

                <div className={styles.expGrid}>
                  {group.experiences.map((experience) => (
                    <div
                      key={experience.company}
                      className={styles.expRow}
                    >
                      <span className={styles.expBrand}>
                        {experience.logo && (
                          <span className={styles.expLogoBox}>
                            <img
                              src={experience.logo}
                              alt={experience.company}
                              className={
                                experience.logoRounded
                                  ? `${styles.expLogoImg} ${styles.expLogoImgRounded}`
                                  : styles.expLogoImg
                              }
                            />
                          </span>
                        )}
                        <span className={styles.expCompanyGroup}>
                          <span className={styles.expCompany}>{experience.company}</span>
                          {experience.badge && (
                            <span className={styles.expBadge}>
                              <span
                                className={styles.expBadgeDot}
                                style={{ backgroundColor: experience.badgeColor || "#111111" }}
                                aria-hidden="true"
                              />
                              {experience.badge}
                            </span>
                          )}
                        </span>
                      </span>
                      <span className={styles.expInfo}>
                        <span className={styles.expRole}>{experience.role}</span>
                        <span className={styles.expSummary}>{experience.summary}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      </div>
    </TocPageLayout>
  );
}
