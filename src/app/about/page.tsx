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
        { id: "SZTU-Blockchain", label: "SZTU 链协" },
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
              <a href="#SZTU-Blockchain" className="b-ghost-pill">
                SZTU 链协 ↓
              </a>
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

      {/* 01.1 / SZTU BLOCKCHAIN ASSOCIATION — Founder Lead-in Card */}
      <section className="b-card-surface" id="SZTU-Blockchain">
        <div className="b-inner-wrap">
          <span className="b-index-label">01.1 / FOUNDER &amp; ECOSYSTEM</span>
          <div className={styles.sztuEntryGrid}>
            <div className={styles.sztuInfoCol}>
              <div className={styles.sztuEyebrowRow}>
                <span className={styles.sztuFounderBadge}>
                  <span
                    className={styles.expBadgeDot}
                    style={{ backgroundColor: "#073684" }}
                    aria-hidden="true"
                  />
                  创始人 · 会长
                </span>
                <span className={styles.sztuTimeTag}>2023 – 至今</span>
              </div>
              <h2 className={styles.sztuTitle}>SZTU 链协 · 创始人</h2>
              <p className={styles.sztuDesc}>
                从 <strong>0→1</strong> 创立深圳技术大学区块链协会，围绕
                <strong>教育、技术与行业研究</strong>搭建校园 Web3 生态，统筹
                <strong>组织架构建设、用户增长、品牌运营、商务拓展</strong>及项目管理。
              </p>

              <div className={styles.sztuMetricsRow}>
                <div className={styles.sztuMetricItem}>
                  <span className={styles.sztuMetricVal}>400+</span>
                  <span className={styles.sztuMetricLabel}>校园垂直社群</span>
                </div>
                <div className={styles.sztuMetricItem}>
                  <span className={styles.sztuMetricVal}>30+</span>
                  <span className={styles.sztuMetricLabel}>行业嘉宾 / KOL</span>
                </div>
                <div className={styles.sztuMetricItem}>
                  <span className={styles.sztuMetricVal}>10+</span>
                  <span className={styles.sztuMetricLabel}>外部合作项目</span>
                </div>
                <div className={styles.sztuMetricItem}>
                  <span className={styles.sztuMetricVal}>3 场</span>
                  <span className={styles.sztuMetricLabel}>联合黑客松</span>
                </div>
              </div>

              <div className={styles.sztuActionRow}>
                <Link href="/work/sztu-blockchain" className={styles.sztuJumpBtn}>
                  进入经历详情页 ↗
                </Link>
                <span className={styles.sztuJumpHint}>
                  查看组织架构、商务拓展与赛事共建全貌 →
                </span>
              </div>
            </div>

            <Link
              href="/work/sztu-blockchain"
              className={styles.sztuMediaFrame}
              aria-label="进入 SZTU 链协创始人经历详情页"
            >
              <img
                src="/images/about/sztu-blockchain.jpg"
                alt="深圳技术大学区块链协会"
                className={styles.sztuMediaImg}
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 01.2 / WORK EXPERIENCE */}
      {about.work.display && (
        <section className="b-card-surface" id={about.work.title}>
          <div className="b-inner-wrap">
            <span className="b-index-label">01.2 / EXPERIENCE</span>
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
