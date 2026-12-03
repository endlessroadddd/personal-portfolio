"use client";

import Link from "next/link";
import type React from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { SztuZoomThumb } from "@/components/sztu/SztuZoomThumb";
import styles from "@/components/sztu/sztu.module.scss";
import { useLocale } from "@/i18n/LocaleContext";

export function SztuPageContent({ children }: { children?: React.ReactNode }) {
  const { isEn } = useLocale();

  return (
    <div className={styles.page}>
      {children}

      {/* Top Navigation */}
      <header className={styles.topNav}>
        <Link href="/about#SZTU-Blockchain" className={styles.backLink}>
          {isEn ? "← Back to About Me" : "← 返回 About Me"}
        </Link>
        <div className={styles.topNavRight}>
          <Link href="/" className={styles.quietNavLink}>
            {isEn ? "Home" : "首页"}
          </Link>
          <span className={styles.navBadge}>
            {isEn ? "02 / EXPERIENCE · SZTUBA CASE" : "02 / EXPERIENCE · SZTUBA 深度经历"}
          </span>
          <LanguageToggle />
        </div>
      </header>

      {/* Hero Panel: Conclusion + 5-Column Ledger */}
      <section className={`${styles.panel} ${styles.heroPanel}`}>
        <div className={styles.heroTopRow}>
          <span className={styles.heroEyebrow}>FOUNDER &amp; PRESIDENT · 0-TO-1 GROWTH</span>
          <span className={styles.heroTime}>{isEn ? "2023 – Present" : "2023 - 至今"}</span>
        </div>
        <h1 className={styles.heroTitle}>
          {isEn ? "SZTU Blockchain · Founder" : "SZTU 链协 · 创始人"}
        </h1>
        <p className={styles.heroLead}>
          {isEn
            ? "Founded the Shenzhen Technology University Blockchain Association from 0-to-1, building a campus technology & research ecosystem across org design, user growth, brand operations, business development, and event execution."
            : "从 0-1 创立深圳技术大学区块链协会，围绕教育、技术与行业研究搭建 Web3 生态，负责组织架构建设、用户增长、品牌运营、商务拓展及项目管理。"}
        </p>

        <div className={styles.ledgerBar}>
          <div className={styles.ledgerCol}>
            <span className={`${styles.ledgerNum} ${styles.ledgerNumBlue}`}>0 → 1</span>
            <span className={styles.ledgerLabel}>
              {isEn ? "Founding & Governance" : "创立与治理"}
            </span>
          </div>
          <div className={styles.ledgerCol}>
            <span className={styles.ledgerNum}>400+</span>
            <span className={styles.ledgerLabel}>
              {isEn ? "Campus Community" : "校园垂直社群"}
            </span>
          </div>
          <div className={styles.ledgerCol}>
            <span className={styles.ledgerNum}>30+</span>
            <span className={styles.ledgerLabel}>
              {isEn ? "Industry Speakers" : "行业嘉宾 / KOL"}
            </span>
          </div>
          <div className={styles.ledgerCol}>
            <span className={styles.ledgerNum}>10+</span>
            <span className={styles.ledgerLabel}>
              {isEn ? "External Partners" : "外部合作项目"}
            </span>
          </div>
          <div className={styles.ledgerCol}>
            <span className={styles.ledgerNum}>{isEn ? "3" : "3 场"}</span>
            <span className={styles.ledgerLabel}>
              {isEn ? "Co-Hosted Hackathons" : "联合举办黑客松"}
            </span>
          </div>
        </div>
      </section>

      {/* 01 / Organization Architecture */}
      <section className={`${styles.panel} ${styles.collapsiblePanel}`} tabIndex={0}>
        <div className={styles.secBar}>
          <div className={styles.secTitleGroup}>
            <span className={styles.secIndex}>01 /</span>
            <h2 className={styles.secHeading}>
              {isEn ? "Org Architecture" : "组织建设"}
            </h2>
            <span className={styles.secTitle}>
              {isEn
                ? "Three Core Departments & Operating Flywheel"
                : "三大核心部门分工与体系运转"}
            </span>
          </div>
          <div className={styles.secRightGroup}>
            <SztuZoomThumb
              src="/images/sztu/org-chart.png"
              alt={
                isEn
                  ? "SZTUBA Org Chart & Growth Flywheel"
                  : "SZTUBA 组织架构与正向飞轮图"
              }
              textLabel={isEn ? "View Org Chart ⤢" : "查看架构原图 ⤢"}
            />
            <span className={styles.secTag}>
              {isEn
                ? "Engineering · Research · Brand Ops"
                : "技术科普 · 赛道研报 · 品牌宣发"}
            </span>
          </div>
        </div>

        <div className={styles.secDetails}>
          <div className={styles.secDetailsInner}>
            <div className={styles.orgStrip}>
              <div className={styles.orgLeft}>
                <h3 className={styles.orgLeftTitle}>
                  {isEn ? "Team Structure & Operating System" : "团队架构与飞轮运转"}
                </h3>
                <p className={styles.orgLeftDesc}>
                  {isEn
                    ? "Established department charters, talent recruitment, KPI tracking, and cross-functional workflows—evolving the association from founder-led hustle into a self-sustaining organization."
                    : "建立部门分工、人才招募、KPI 考核与项目协作机制，推动组织从个人驱动向体系化团队运营演进。"}
                </p>
              </div>

              <div className={styles.orgTrio}>
                <div className={styles.orgCell}>
                  <span className={styles.orgCellHead}>
                    {isEn ? "Engineering Dept." : "技术部"}
                  </span>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· Core protocol & smart contract workshops"
                      : "· 区块链底层技术科普交流"}
                  </p>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· Hackathon team formation & shipping"
                      : "· 黑客松组队参赛攻坚"}
                  </p>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· Open-source contributions & bounties"
                      : "· 参与开源项目与 Bounty"}
                  </p>
                </div>
                <div className={styles.orgCell}>
                  <span className={styles.orgCellHead}>
                    {isEn ? "Research Dept." : "投研部"}
                  </span>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· AI & digital asset sector landscaping"
                      : "· AI & Web3 赛道调研"}
                  </p>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· Deep-dive industry research reports"
                      : "· 撰写深度行业研报"}
                  </p>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· National & ecosystem research competitions"
                      : "· 参与投研报告竞赛"}
                  </p>
                </div>
                <div className={styles.orgCell}>
                  <span className={styles.orgCellHead}>
                    {isEn ? "Growth & Brand Dept." : "运营设计部"}
                  </span>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· Editorial content & visual identity"
                      : "· 公众号内容与海报 VI"}
                  </p>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· External partner BD & sponsorship"
                      : "· 外部项目方商务对接"}
                  </p>
                  <p className={styles.orgCellItem}>
                    {isEn
                      ? "· 400+ community growth & campus IP"
                      : "· 400+ 社群增长与品牌 IP"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Business Development & Growth */}
      <section className={`${styles.panel} ${styles.collapsiblePanel}`} tabIndex={0}>
        <div className={styles.secBar}>
          <div className={styles.secTitleGroup}>
            <span className={styles.secIndex}>02 /</span>
            <h2 className={styles.secHeading}>
              {isEn ? "BD & Growth" : "商务拓展"}
            </h2>
            <span className={styles.secTitle}>
              {isEn
                ? "External Partnerships & Campus Growth Execution"
                : "外部合作与校园增长实战"}
            </span>
          </div>
          <span className={styles.secTag}>
            {isEn
              ? "10+ Ecosystem Partners · Targeted User Acquisition"
              : "10+ 外部项目方 · 资源置换与精准获客"}
          </span>
        </div>

        <div className={styles.secDetails}>
          <div className={styles.secDetailsInner}>
            <div className={styles.stripGrid2}>
              <article className={styles.wideStripCard}>
                <SztuZoomThumb src="/images/sztu/sui.jpg" alt="Sui Community Meetup @ShenZhen" />
                <div className={styles.stripContent}>
                  <div className={styles.stripHeaderRow}>
                    <span className={styles.stripEyebrow}>ECOSYSTEM MEETUP</span>
                    <a
                      href="https://mp.weixin.qq.com/s/iEufEA3npuO2HHOLRkblEw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.stripExtLink}
                    >
                      {isEn ? "Recap ↗" : "推文回顾 ↗"}
                    </a>
                  </div>
                  <h3 className={styles.stripTitle}>
                    {isEn ? "Sui Shenzhen Developer Meetup" : "Sui 深圳线下社区 Meetup"}
                  </h3>
                  <p className={styles.stripDesc}>
                    {isEn
                      ? "Brought Sui ecosystem insights to Shenzhen, connecting South China builders for offline technical workshops and collaboration."
                      : "引入 Sui 生态解析与创始使命，聚合华南开发者线下深入交流与技术合作。"}
                  </p>
                </div>
              </article>

              <article className={styles.wideStripCard}>
                <SztuZoomThumb
                  src="/images/sztu/biteagle.jpg"
                  alt="SZTUBA × BitEagle On-Chain Research Lecture"
                />
                <div className={styles.stripContent}>
                  <div className={styles.stripHeaderRow}>
                    <span className={styles.stripEyebrow}>RESEARCH LECTURE</span>
                    <a
                      href="https://luma.com/y2ztj2g1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.stripExtLink}
                    >
                      {isEn ? "Event Page ↗" : "活动主页 ↗"}
                    </a>
                  </div>
                  <h3 className={styles.stripTitle}>
                    {isEn
                      ? "SZTUBA × BitEagle Research Workshop"
                      : "SZTUBA × 比特鹰 投研实战"}
                  </h3>
                  <p className={styles.stripDesc}>
                    {isEn
                      ? "Covered project evaluation frameworks, hands-on on-chain data analytics, security playbooks, and governance proposal deep dives."
                      : "涵盖百倍项目捕获方法论、链上数据分析实战、防骗白皮书与 SIMD-0228 提案解读。"}
                  </p>
                </div>
              </article>
            </div>

            {/* Psy Protocol Minimal Ribbon */}
            <div className={styles.psyRibbon}>
              <div>
                <div className={styles.psyHead}>
                  {isEn ? "Psy Protocol Growth Experiment" : "Psy Protocol 增长营销实验"}
                </div>
                <div className={styles.psyHeadSub}>
                  {isEn
                    ? "Low-friction social referrals + high-intent builder onboarding"
                    : "低门槛社交裂变 + 高净值定向拉新"}
                </div>
              </div>
              <div className={styles.psyStep}>
                <span className={styles.psyStepTag}>
                  {isEn ? "STEP 01 · SOCIAL VIRAL REACH" : "STEP 01 · 朋友圈集赞抽奖"}
                </span>
                <p className={styles.psyStepText}>
                  {isEn
                    ? "Designed a 3-like social share raffle with custom merch incentives to rapidly break out across campus feeds."
                    : "转发推文集 3 个赞即可参与分级抽奖并获定制布袋周边，快速破圈获取校内初始关注。"}
                </p>
              </div>
              <div className={styles.psyStep}>
                <span className={styles.psyStepTag}>
                  {isEn ? "STEP 02 · TARGETED 10-BUILDER REFERRAL" : "STEP 02 · 10 人定向邀新"}
                </span>
                <p className={styles.psyStepText}>
                  {isEn
                    ? "Rewarded members who referred 10+ CS/engineering peers with exclusive swag, converting broad reach into high-retention technical talent."
                    : "定向拉入 10 位开发者或相关背景学生兑换专属周边，完成垂直技术用户高价值沉淀。"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / Hackathons, Co-learning & Campus Alliances */}
      <section className={`${styles.panel} ${styles.collapsiblePanel}`} tabIndex={0}>
        <div className={styles.secBar}>
          <div className={styles.secTitleGroup}>
            <span className={styles.secIndex}>03 /</span>
            <h2 className={styles.secHeading}>
              {isEn ? "Hackathons & Alliances" : "赛事共建"}
            </h2>
            <span className={styles.secTitle}>
              {isEn
                ? "Hackathon Squads, Co-Learning Camps & University Network"
                : "黑客松组队、系统共学与跨校联办"}
            </span>
          </div>
          <span className={styles.secTag}>
            {isEn ? "3 Hackathons · Industry-Academia Bridge" : "3 场黑客松 · 产学研结合"}
          </span>
        </div>

        <div className={styles.secDetails}>
          <div className={styles.secDetailsInner}>
            {/* Flagship Wide Banner: ETH Hangzhou */}
            <article className={styles.wideStripCardLarge}>
              <SztuZoomThumb
                src="/images/sztu/eth-hangzhou.jpg"
                alt="SZTUBA Team at ETH Hangzhou Hackathon"
              />
              <div className={`${styles.stripContent} ${styles.stripContentLarge}`}>
                <div className={styles.stripHeaderRow}>
                  <span className={styles.stripEyebrow}>
                    {isEn ? "FLAGSHIP HACKATHON · TEAM LEAD" : "FLAGSHIP HACKATHON · 组队征战"}
                  </span>
                  <a
                    href="https://mp.weixin.qq.com/s/QKPxnrvpfTh4kUzNhV_gtg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.stripExtLink}
                  >
                    {isEn ? "Field Recap ↗" : "征战纪实 ↗"}
                  </a>
                </div>
                <h3 className={`${styles.stripTitle} ${styles.stripTitleLarge}`}>
                  {isEn ? "Leading Squads at ETH Hangzhou Hackathon" : "带队参加 ETH 杭州黑客松"}
                </h3>
                <p className={styles.stripDesc}>
                  {isEn
                    ? "Organized and led campus engineering squads to compete on-site alongside top builders and venture judges, shipping full-stack prototypes across smart contracts, decentralized finance, and AI × Crypto tracks."
                    : "汇聚顶尖开发者、行业专家与投资机构，SZTU 链协组织校内技术团队赴现场参赛，围绕智能合约开发、去中心化金融（DeFi）及 AI × Crypto 等前沿赛道完成实战攻坚与项目交付。"}
                </p>
              </div>
            </article>

            {/* 2x2 Compact Horizontal Cards */}
            <div className={styles.stripGrid2}>
              <article className={styles.wideStripCard}>
                <SztuZoomThumb
                  src="/images/sztu/moledao-camp.jpg"
                  alt="SZTUBA × Moledao Structured Co-Learning Camp"
                />
                <div className={styles.stripContent}>
                  <div className={styles.stripHeaderRow}>
                    <span className={styles.stripEyebrow}>SYSTEM LEARNING</span>
                  </div>
                  <h3 className={styles.stripTitle}>
                    {isEn ? "SZTUBA × Moledao Co-Learning Camp" : "SZTUBA × Moledao 共学营"}
                  </h3>
                  <p className={styles.stripDesc}>
                    {isEn
                      ? "Structured bootcamp combining video lectures, post-class quizzes, dedicated TA office hours, and cohort accountability."
                      : "采用「视频讲座 + 课后 Quiz + 专属社群护航 + 专业助教答疑」体系化模式，支持无限回放与前沿研讨。"}
                  </p>
                </div>
              </article>

              <article className={styles.wideStripCard}>
                <SztuZoomThumb
                  src="/images/sztu/debate.jpg"
                  alt="1st Cypherpunk Debate South China Regional"
                  position="top"
                />
                <div className={styles.stripContent}>
                  <div className={styles.stripHeaderRow}>
                    <span className={styles.stripEyebrow}>DEBATE &amp; THINKING</span>
                  </div>
                  <h3 className={styles.stripTitle}>
                    {isEn
                      ? "Cypherpunk Debate (South China Regional)"
                      : "密码朋克辩论赛（华南赛区）"}
                  </h3>
                  <p className={styles.stripDesc}>
                    {isEn
                      ? "Co-organized the South China regional tournament with Plancker, fostering critical debate on digital public goods and governance tradeoffs."
                      : "联合 Plancker 协办华南赛区，传播密码朋克精神，引发对加密公共议题与社区治理局限的深度思辨。"}
                  </p>
                </div>
              </article>

              <article className={styles.wideStripCard}>
                <SztuZoomThumb
                  src="/images/sztu/alumni-share.jpg"
                  alt="Tencent TBaaS Alumni Engineering Session"
                  position="upper"
                />
                <div className={styles.stripContent}>
                  <div className={styles.stripHeaderRow}>
                    <span className={styles.stripEyebrow}>ALUMNI SESSION</span>
                    <a
                      href="https://mp.weixin.qq.com/s/L04JSfc_hbHLK9GSiHXLaA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.stripExtLink}
                    >
                      {isEn ? "Recap ↗" : "推文回顾 ↗"}
                    </a>
                  </div>
                  <h3 className={styles.stripTitle}>
                    {isEn
                      ? "Alumni Session: Tencent TBaaS Engineering"
                      : "行业分享：腾讯 TBaaS 校友专场"}
                  </h3>
                  <p className={styles.stripDesc}>
                    {isEn
                      ? "Invited alumni blockchain engineers from Tencent to share production insights on AntChain and enterprise Ethereum infrastructure."
                      : "特邀前深圳零一学院、腾讯区块链技术工学长返校交流，拆解蚂蚁链与企业级以太坊平台实战经验。"}
                  </p>
                </div>
              </article>

              <article className={styles.wideStripCard}>
                <SztuZoomThumb
                  src="/images/sztu/campus-space.jpg"
                  alt="Inter-University Web3 Community Alliance Space"
                  position="top"
                />
                <div className={styles.stripContent}>
                  <div className={styles.stripHeaderRow}>
                    <span className={styles.stripEyebrow}>CAMPUS ALLIANCE</span>
                    <a
                      href="https://mp.weixin.qq.com/s/HbY-1KzYYdRsI353dRzN-g"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.stripExtLink}
                    >
                      {isEn ? "Details ↗" : "活动详情 ↗"}
                    </a>
                  </div>
                  <h3 className={styles.stripTitle}>
                    {isEn
                      ? "Inter-University Builder Alliance Space"
                      : "高校 Web3 招新联合 Space"}
                  </h3>
                  <p className={styles.stripDesc}>
                    {isEn
                      ? "Joined Wuhan Univ., Jilin Univ., 0xU, LXDAO & OpenBuild to share playbooks on campus talent onboarding and open-source community growth."
                      : "携手武大 Web3、成信大、吉大、0xU、LXDAO、OpenBuild 等高校与开源社区探讨招新与社群运营心法。"}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footerBar}>
        SZTUBA · SHENZHEN TECHNOLOGY UNIVERSITY BLOCKCHAIN ASSOCIATION · FOUNDER
      </footer>
    </div>
  );
}
