"use client";

import Link from "next/link";
import type React from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { TocPageLayout } from "@/components/PageToc";
import { SocialLinks } from "@/components/SocialLinks";
import { XiaohongshuStrip } from "@/components/about/XiaohongshuStrip";
import styles from "@/components/about/about.module.scss";
import { useLocale } from "@/i18n/LocaleContext";
import { about, person } from "@/resources";

interface LocalizedExpItem {
  company: { zh: string; en: string };
  badge: { zh: string; en: string };
  badgeColor: string;
  logo: string;
  logoRounded?: boolean;
  role: { zh: string; en: string };
  summary: { zh: React.ReactNode; en: React.ReactNode };
  href: string;
}

const EXPERIENCE_GROUPS_I18N: { year: string; experiences: LocalizedExpItem[] }[] = [
  {
    year: "2026",
    experiences: [
      {
        company: { zh: "MEXC", en: "MEXC" },
        badge: { zh: "Top5 交易所", en: "Top 5 Exchange" },
        badgeColor: "#0052FF",
        logo: "/images/about/logos/mexc.png",
        role: { zh: "增长运营", en: "Growth Operations" },
        summary: {
          zh: (
            <>
              参与<strong>区域交易活动策划</strong>、<strong>推广执行</strong>与
              <strong>活动效果复盘</strong>。
            </>
          ),
          en: (
            <>
              Drove <strong>regional trading campaign planning</strong>,{" "}
              <strong>go-to-market execution</strong>, and{" "}
              <strong>post-campaign ROI attribution</strong>.
            </>
          ),
        },
        href: "/about/experience/mexc",
      },
      {
        company: { zh: "BingX", en: "BingX" },
        badge: { zh: "Top10 交易所", en: "Top 10 Exchange" },
        badgeColor: "#2563EB",
        logo: "/images/about/logos/bingx.png",
        role: { zh: "增长运营", en: "Growth Operations" },
        summary: {
          zh: (
            <>
              面向<strong>东南亚市场</strong>，推进<strong>社群用户转化</strong>与
              <strong>合作渠道重新激活</strong>。
            </>
          ),
          en: (
            <>
              Focused on <strong>Southeast Asia markets</strong>, driving{" "}
              <strong>community funnel conversion</strong> and{" "}
              <strong>dormant partner channel reactivation</strong>.
            </>
          ),
        },
        href: "/about/experience/bingx",
      },
      {
        company: { zh: "Yala", en: "Yala" },
        badge: { zh: "币安投资", en: "Binance-Backed" },
        badgeColor: "#F0B90B",
        logo: "/images/about/logos/yala.png",
        logoRounded: true,
        role: { zh: "市场运营", en: "Marketing & Community" },
        summary: {
          zh: (
            <>
              参与<strong>比特币金融产品</strong>的<strong>用户教育</strong>、
              <strong>社区运营</strong>与<strong>增长活动</strong>。
            </>
          ),
          en: (
            <>
              Led <strong>user onboarding education</strong>,{" "}
              <strong>community operations</strong>, and{" "}
              <strong>growth campaigns</strong> for Bitcoin financial products.
            </>
          ),
        },
        href: "/about/experience/yala",
      },
    ],
  },
  {
    year: "2025",
    experiences: [
      {
        company: { zh: "网易", en: "NetEase" },
        badge: { zh: "互联网大厂", en: "Big Tech" },
        badgeColor: "#E60012",
        logo: "/images/about/logos/netease.png",
        role: { zh: "内容运营", en: "Content Growth Operations" },
        summary: {
          zh: (
            <>
              负责“青媒计划”<strong>双端账号增长</strong>、<strong>AI 内容生产体系搭建</strong>与{" "}
              <strong>5,000+ 人私域社群运营</strong>。
            </>
          ),
          en: (
            <>
              Spearheaded <strong>dual-platform account growth</strong>, built an{" "}
              <strong>AI-assisted content pipeline</strong>, and scaled a{" "}
              <strong>5,000+ member private community</strong>.
            </>
          ),
        },
        href: "/about/experience/netease",
      },
      {
        company: { zh: "SparkLab", en: "SparkLab" },
        badge: { zh: "AI 产品孵化器", en: "AI Incubator" },
        badgeColor: "#111111",
        logo: "/images/about/logos/sparklab.png",
        role: { zh: "开发者关系", en: "Developer Relations" },
        summary: {
          zh: (
            <>
              对接 <strong>30+ 独立开发者</strong>，负责<strong>开发者网络搭建</strong>、
              <strong>内部研究合集撰写</strong>与<strong>线下 Hacker House 组织</strong>。
            </>
          ),
          en: (
            <>
              Connected <strong>30+ indie AI builders</strong>, curated{" "}
              <strong>internal research playbooks</strong>, and co-organized{" "}
              <strong>offline Hacker House residencies</strong>.
            </>
          ),
        },
        href: "/about/experience/sparklab",
      },
    ],
  },
];

export function AboutPageContent({ children }: { children?: React.ReactNode }) {
  const { locale, isEn } = useLocale();

  const tocItems = [
    { id: about.intro.title, label: isEn ? "About Me" : "关于我" },
    { id: "social-media", label: isEn ? "Creator Media" : "自媒体经历" },
    { id: "SZTU-Blockchain", label: isEn ? "SZTU Blockchain" : "SZTU 链协" },
    { id: about.work.title, label: isEn ? "Work Experience" : "工作经历" },
  ];

  return (
    <TocPageLayout heading="About Me" items={tocItems}>
      <div className="b-section-page">
        {children}

        {/* 01 / ABOUT ME Hero Card */}
        <section className="b-card-surface b-surface-hero" id={about.intro.title}>
          <div className="b-inner-wrap">
            <div className="b-section-nav-row">
              <Link href="/" className="b-ghost-pill">
                &lt;- Home
              </Link>
              <div className="b-section-pills" style={{ alignItems: "center" }}>
                <a href="#SZTU-Blockchain" className="b-ghost-pill">
                  {isEn ? "SZTU Blockchain ↓" : "SZTU 链协 ↓"}
                </a>
                <a href="#Work Experience" className="b-ghost-pill">
                  {isEn ? "Experience ↓" : "工作经历 ↓"}
                </a>
                <Link href="/hackathons" className="b-ghost-pill">
                  {isEn ? "Hackathons ↗" : "比赛经历 ↗"}
                </Link>
                <Link href="/blog" className="b-ghost-pill">
                  Blog &amp; Notes ↗
                </Link>
                <LanguageToggle />
              </div>
            </div>

            <div className={styles.heroGrid}>
              {about.avatar.display && (
                <div className={styles.profileCol}>
                  <div className={styles.portraitFrame}>
                    <img src={person.avatar} alt={person.name} className={styles.portraitImg} />
                  </div>
                  <p className={styles.profileMeta}>
                    {isEn
                      ? "Class of '04 · Big Data · Shenzhen & Qingyuan"
                      : "04 | 大数据专业｜base 深圳&清远"}
                  </p>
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
                        {isEn
                          ? "AI × Crypto × Cross-Border E-Commerce | INTJ"
                          : "AI x Crypto x 跨境电商 | intj 庚金"}
                      </p>
                      <p className={styles.bioLine}>
                        {isEn
                          ? "Hobbies: Hiking 🥾 / Fitness 🏋️ / Food 🍴 / Travel 🌍 / Ball Sports"
                          : "hobbies：户外 🥾 / 健身🏋️ / 吃美食🍴 / 旅游🌍 / 各种球类运动"}
                      </p>
                      <p className={styles.bioLine}>
                        {isEn
                          ? "AI + Marketing creator · Price Action student"
                          : "AI+MKT自媒体创作中，价格行为学 学习者"}
                      </p>
                      <p className={styles.bioLine}>
                        {isEn
                          ? "Deeply focused on growth data analytics & applied AI"
                          : "对增长数据分析，AI 很感兴趣"}
                      </p>
                    </div>
                  )}
                </div>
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
                    {isEn ? "Founder · President" : "创始人 · 会长"}
                  </span>
                  <span className={styles.sztuTimeTag}>
                    {isEn ? "2023 – Present" : "2023 – 至今"}
                  </span>
                </div>
                <h2 className={styles.sztuTitle}>
                  {isEn ? "SZTU Blockchain · Founder" : "SZTU 链协 · 创始人"}
                </h2>
                <p className={styles.sztuDesc}>
                  {isEn ? (
                    <>
                      Founded the Shenzhen Technology University Blockchain Association from{" "}
                      <strong>0→1</strong>, building a campus ecosystem centered on{" "}
                      <strong>technical education, engineering &amp; industry research</strong>,
                      overseeing{" "}
                      <strong>
                        org governance, user growth, brand operations &amp; business development
                      </strong>
                      .
                    </>
                  ) : (
                    <>
                      从 <strong>0→1</strong> 创立深圳技术大学区块链协会，围绕
                      <strong>教育、技术与行业研究</strong>搭建校园 Web3 生态，统筹
                      <strong>组织架构建设、用户增长、品牌运营、商务拓展</strong>及项目管理。
                    </>
                  )}
                </p>

                <div className={styles.sztuMetricsRow}>
                  <div className={styles.sztuMetricItem}>
                    <span className={styles.sztuMetricVal}>400+</span>
                    <span className={styles.sztuMetricLabel}>
                      {isEn ? "Active Members" : "校园垂直社群"}
                    </span>
                  </div>
                  <div className={styles.sztuMetricItem}>
                    <span className={styles.sztuMetricVal}>30+</span>
                    <span className={styles.sztuMetricLabel}>
                      {isEn ? "Industry Speakers" : "行业嘉宾 / KOL"}
                    </span>
                  </div>
                  <div className={styles.sztuMetricItem}>
                    <span className={styles.sztuMetricVal}>10+</span>
                    <span className={styles.sztuMetricLabel}>
                      {isEn ? "Ecosystem Partners" : "外部合作项目"}
                    </span>
                  </div>
                  <div className={styles.sztuMetricItem}>
                    <span className={styles.sztuMetricVal}>{isEn ? "3" : "3 场"}</span>
                    <span className={styles.sztuMetricLabel}>
                      {isEn ? "Co-Hosted Hackathons" : "联合黑客松"}
                    </span>
                  </div>
                </div>

                <div className={styles.sztuActionRow}>
                  <Link href="/work/sztu-blockchain" className={styles.sztuJumpBtn}>
                    {isEn ? "View Founder Case ↗" : "进入经历详情页 ↗"}
                  </Link>
                  <span className={styles.sztuJumpHint}>
                    {isEn
                      ? "Org architecture, BD partnerships & hackathon execution →"
                      : "查看组织架构、商务拓展与赛事共建全貌 →"}
                  </span>
                </div>
              </div>

              <Link
                href="/work/sztu-blockchain"
                className={styles.sztuMediaFrame}
                aria-label={
                  isEn
                    ? "Open SZTU Blockchain Founder Case Study"
                    : "进入 SZTU 链协创始人经历详情页"
                }
              >
                <img
                  src="/images/about/sztu-blockchain.jpg"
                  alt={
                    isEn
                      ? "Shenzhen Technology University Blockchain Association"
                      : "深圳技术大学区块链协会"
                  }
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
              <h2 className="b-display-title">
                {isEn ? "Work Experience" : about.work.title}
              </h2>

              {EXPERIENCE_GROUPS_I18N.map((group) => (
                <div key={group.year} className={styles.expYearGroup}>
                  <div className={styles.expYear}>
                    <span>{group.year}</span>
                    <span className={styles.expYearDash} aria-hidden="true" />
                  </div>

                  <div className={styles.expGrid}>
                    {group.experiences.map((experience) => (
                      <div key={experience.href} className={styles.expRow}>
                        <span className={styles.expBrand}>
                          {experience.logo && (
                            <span className={styles.expLogoBox}>
                              <img
                                src={experience.logo}
                                alt={experience.company[locale]}
                                className={
                                  experience.logoRounded
                                    ? `${styles.expLogoImg} ${styles.expLogoImgRounded}`
                                    : styles.expLogoImg
                                }
                              />
                            </span>
                          )}
                          <span className={styles.expCompanyGroup}>
                            <span className={styles.expCompany}>
                              {experience.company[locale]}
                            </span>
                            {experience.badge && (
                              <span className={styles.expBadge}>
                                <span
                                  className={styles.expBadgeDot}
                                  style={{
                                    backgroundColor: experience.badgeColor || "#111111",
                                  }}
                                  aria-hidden="true"
                                />
                                {experience.badge[locale]}
                              </span>
                            )}
                          </span>
                        </span>
                        <span className={styles.expInfo}>
                          <span className={styles.expRole}>{experience.role[locale]}</span>
                          <span className={styles.expSummary}>
                            {experience.summary[locale]}
                          </span>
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
