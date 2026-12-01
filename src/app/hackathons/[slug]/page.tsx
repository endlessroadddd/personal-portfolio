import { LightboxMedia } from "@/components/hackathons/LightboxMedia";
import { VideoPreviewPlayer } from "@/components/hackathons/VideoPreviewPlayer";
import styles from "@/components/hackathons/hackathons.module.scss";
import { about, baseURL, person } from "@/resources";
import { HACKATHON_CASES, hackathonsSection } from "@/resources/hackathons";
import { Meta, Schema } from "@once-ui-system/core";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return HACKATHON_CASES.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = HACKATHON_CASES.find((c) => c.slug === slug);
  if (!item) return {};

  const metadata = Meta.generate({
    title: `${item.heroTitle} – ${person.name}`,
    description: item.cardSummary,
    baseURL: baseURL,
    image: item.cardVisual.src,
    path: `${hackathonsSection.path}/${item.slug}`,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default async function HackathonCaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = HACKATHON_CASES.find((c) => c.slug === slug);

  if (!item) {
    notFound();
  }

  const getPositionClass = (pos?: "badge" | "pitch" | "venue") => {
    if (pos === "badge") return styles.photoBadgeImg;
    if (pos === "pitch") return styles.photoPitchImg;
    if (pos === "venue") return styles.photoVenueImg;
    return "";
  };

  return (
    <div className={styles.page}>
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${hackathonsSection.path}/${item.slug}`}
        title={item.heroTitle}
        description={item.cardSummary}
        image={`${baseURL}${item.cardVisual.src}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <header className={styles.topNav}>
        <Link href={hackathonsSection.path} className={styles.backLink}>
          ← {hackathonsSection.title}
        </Link>
        <nav className={styles.navLinks} aria-label="Page actions">
          <Link href="/" className={styles.quietNavLink}>
            首页
          </Link>
          {item.showcaseUrl ? (
            <a
              href={item.showcaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quietNavLink}
            >
              {item.showcaseLabel ?? "官方获奖记录 ↗"}
            </a>
          ) : item.secondaryAnchor ? (
            <a href={item.secondaryAnchor.href} className={styles.quietNavLink}>
              {item.secondaryAnchor.label}
            </a>
          ) : null}
          {item.secondaryExternalUrl && (
            <a
              href={item.secondaryExternalUrl.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quietNavLink}
            >
              {item.secondaryExternalUrl.label}
            </a>
          )}
        </nav>
      </header>

      {/* Hero: Editorial Heading + Product Screen or Research Overview Specimen */}
      <section className={`${styles.panel} ${styles.heroSection}`}>
        <div className={styles.heroCopy}>
          <span className={styles.monoMeta}>{item.heroEyebrow}</span>
          <h1 className={styles.heroTitle}>{item.heroTitle}</h1>
        </div>

        <div className={styles.heroMetaBar}>
          <div className={styles.heroMetaItems}>
            <div className={styles.heroMetaItem}>
              <span>个人职责</span>
              <strong>{item.role}</strong>
            </div>
            <div className={styles.heroMetaItem}>
              <span>定位方向</span>
              <strong>{item.tags.join(" · ")}</strong>
            </div>
            {item.extraMeta && (
              <div className={styles.heroMetaItem}>
                <span>{item.extraMeta.label}</span>
                <strong>{item.extraMeta.value}</strong>
              </div>
            )}
          </div>
          {item.showcaseUrl ? (
            <a
              href={item.showcaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryLink}
            >
              {item.heroActionLabel ?? item.showcaseLabel ?? "官方记录 ↗"}
            </a>
          ) : (
            <a href="#outcome" className={styles.heroAwardTag}>
              {item.event} · {item.awardTitle}
            </a>
          )}
        </div>

        {item.executiveBrief && (
          <div className={styles.executiveBlock}>
            <p className={styles.executiveSummary}>{item.executiveBrief.summary}</p>
            <div className={styles.conclusionStrip}>
              {item.executiveBrief.conclusions.map((conc) => (
                <div key={conc.index} className={styles.conclusionCol}>
                  <span className={styles.monoIndex}>{conc.index}</span>
                  <h2 className={styles.conclusionHeading}>{conc.title}</h2>
                  <p className={styles.conclusionBody}>{conc.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {item.heroVisual.kind === "image" ? (
          <div className={styles.heroVisual}>
            <img src={item.heroVisual.src} alt={item.heroVisual.alt} className={styles.mediaImg} />
          </div>
        ) : item.heroVisual.kind === "video" ? (
          <VideoPreviewPlayer {...item.heroVisual.spec} />
        ) : (
          <LightboxMedia
            src={item.heroVisual.src}
            alt={item.heroVisual.alt}
            label={item.heroVisual.label}
            frameClassName={styles.heroDiagramFrame}
            imgClassName={styles.heroDiagramImg}
          />
        )}
      </section>

      {/* 01 Overview + 02 Key Insights (Asymmetric Split, omitted when condensed into Executive Hero) */}
      {item.overview && item.insights && (
        <section className={styles.panel}>
          <div className={styles.overviewInsightsGrid}>
            <div>
              <div className={styles.sectionHead}>
                <span className={styles.monoIndex}>01 · Project overview</span>
                <h2>项目背景</h2>
              </div>
              <div className={styles.prose}>
                {item.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <div className={styles.sectionHead}>
                <span className={styles.monoIndex}>02 · Key insights</span>
                <h2>核心洞察</h2>
              </div>
              <div className={styles.insightsList}>
                {item.insights.map((ins) => (
                  <div key={ins.dimension} className={styles.insightRow}>
                    <span className={styles.insightLabel}>{ins.dimension}</span>
                    <p className={styles.insightBody}>{ins.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contribution + Architectural 4-Stage Pipeline Ledger */}
      <section className={`${styles.panel} ${styles.panelMuted}`}>
        <div className={styles.contributionWrap}>
          <div className={styles.contributionText}>
            <div className={styles.sectionHead}>
              <span className={styles.monoIndex}>
                {item.contributionSectionIndex ?? "03 · My contribution"}
              </span>
              <h2>我的贡献</h2>
            </div>
            <div className={styles.prose}>
              {item.contribution.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <section className={styles.schematicPanel} aria-label={item.growthModel.title}>
            <div className={styles.schematicHeader}>
              <div>
                <h3>{item.growthModel.title}</h3>
                <p>{item.growthModel.subtitle}</p>
              </div>
              <span className={styles.monoMeta}>{item.growthModel.badgeLabel}</span>
            </div>

            <div className={styles.funnelTrack}>
              <div className={styles.funnelRail} aria-hidden="true" />
              {item.growthModel.stages.map((stage) => (
                <div key={stage.step} className={styles.funnelNode}>
                  <div className={styles.nodeMarkerRow}>
                    <span
                      className={`${styles.nodeDot} ${
                        stage.domain === "bridge"
                          ? styles.nodeDotBridge
                          : stage.domain === "web3"
                            ? styles.nodeDotWeb3
                            : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span className={styles.monoMeta}>Step {stage.step}</span>
                  </div>

                  <div
                    className={`${styles.nodeCard} ${
                      stage.domain === "bridge" ? styles.nodeCardBridge : ""
                    }`}
                  >
                    <div className={styles.nodeHead}>
                      <span>{stage.layer}</span>
                      <h4>{stage.title}</h4>
                    </div>
                    <p className={styles.nodeMech}>{stage.mechanism}</p>
                    <div className={styles.nodeFriction}>{stage.frictionSolved}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.domainAxis}>
              {item.growthModel.domainAxis.map((axisItem) => (
                <span
                  key={axisItem.text}
                  className={axisItem.accent ? styles.domainAxisAccent : undefined}
                >
                  {axisItem.text}
                </span>
              ))}
            </div>
          </section>
        </div>
      </section>

      {/* 04 Solution / Empirical Modeling (Asymmetric Split) */}
      <section className={styles.panel}>
        <div className={styles.solutionSplit}>
          <div className={styles.solutionLeftCol}>
            <div>
              <div className={styles.sectionHead}>
                <span className={styles.monoIndex}>{item.solutionSection.indexLabel}</span>
                <h2>{item.solutionSection.title}</h2>
              </div>
              <div className={styles.prose}>
                {item.solutionSection.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            {item.solutionSection.scoreMetrics && (
              <div className={styles.scoreStrip}>
                {item.solutionSection.scoreMetrics.map((metric) => (
                  <div key={metric.dimension} className={styles.scoreCell}>
                    <div className={styles.scoreCellTop}>
                      <span>{metric.dimension}</span>
                      <em>{metric.weight}</em>
                    </div>
                    <strong className={styles.scoreValue}>{metric.score}</strong>
                    <span className={styles.scoreDetail}>{metric.detail}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {item.solutionSection.visual.enlargeable ? (
            <LightboxMedia
              src={item.solutionSection.visual.src}
              alt={item.solutionSection.visual.alt}
              label={item.solutionSection.visual.label}
              frameClassName={
                item.solutionSection.visual.fit === "contain"
                  ? styles.diagramFrame
                  : styles.mediaFrame
              }
              imgClassName={
                item.solutionSection.visual.fit === "contain" ? styles.diagramImg : styles.mediaImg
              }
            />
          ) : (
            <div className={styles.mediaFrame}>
              <img
                src={item.solutionSection.visual.src}
                alt={item.solutionSection.visual.alt}
                className={styles.mediaImg}
              />
            </div>
          )}
        </div>
      </section>

      {/* 05 Growth Measurement / Consumer Segmentation Table */}
      <section className={styles.panel}>
        <div className={styles.sectionHeadRow}>
          <div className={styles.sectionHead} style={{ marginBottom: 0 }}>
            <span className={styles.monoIndex}>{item.measurementSection.indexLabel}</span>
            <h2>{item.measurementSection.title}</h2>
          </div>
          <span className={styles.quietStatusNote}>{item.measurementSection.note}</span>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.metricsTable}>
            <thead>
              <tr>
                {item.measurementSection.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {item.measurementSection.rows.map((row) => (
                <tr key={row.code}>
                  <td>
                    <span className={styles.tableStage}>
                      <span className={styles.monoMeta}>{row.code}</span>
                      <span className={styles.tablePrimaryGroup}>
                        <span>{row.primary}</span>
                        {row.primarySub && (
                          <span className={styles.tablePrimarySub}>{row.primarySub}</span>
                        )}
                      </span>
                    </span>
                  </td>
                  {row.cells.map((cell) => (
                    <td
                      key={`${row.code}-${cell.text}`}
                      className={cell.strong ? styles.tableMetric : undefined}
                    >
                      {cell.text}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {item.measurementSection.footnote && (
          <p className={styles.tableFootnote}>{item.measurementSection.footnote}</p>
        )}
      </section>

      {/* Outcome + Documentary Photography / Archival Evidence */}
      <section className={styles.panel} id="outcome">
        <div className={styles.outcomeWrap}>
          <div className={styles.outcomeTop}>
            <div className={styles.outcomeLeft}>
              <div className={styles.sectionHead} style={{ marginBottom: 0 }}>
                <span className={styles.monoIndex}>
                  {item.outcomeSectionIndex ?? "06 · Outcome"}
                </span>
                <h2>项目成果</h2>
              </div>
              <div className={styles.prose}>
                <p>{item.outcome.summary}</p>
              </div>
              {(item.showcaseUrl || item.secondaryExternalUrl) && (
                <div className={styles.actionsRow}>
                  {item.showcaseUrl && (
                    <a
                      href={item.showcaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.primaryBtn}
                    >
                      {item.showcaseLabel ?? "查看官方获奖记录 ↗"}
                    </a>
                  )}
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
              )}
            </div>

            <div className={styles.statStack}>
              {item.outcome.highlights.map((hl, idx) => (
                <div
                  key={hl.label}
                  className={`${styles.statItem} ${idx === 0 ? styles.statItemWide : ""}`}
                >
                  <span>{hl.label}</span>
                  <strong>{hl.value}</strong>
                  <small>{hl.caption}</small>
                </div>
              ))}
            </div>
          </div>

          {item.outcome.galleryMode === "photoTriptych" ? (
            <div className={styles.photoMosaic}>
              {item.outcome.gallery.map((photo) => (
                <div key={photo.src} className={styles.photoFrame}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={getPositionClass(photo.positionClass)}
                  />
                </div>
              ))}
            </div>
          ) : item.outcome.galleryMode === "singleDocument" ? (
            <div className={styles.singleDocWrap}>
              {item.outcome.gallery.map((evidence) => (
                <LightboxMedia
                  key={evidence.src}
                  src={evidence.src}
                  alt={evidence.alt}
                  label={evidence.label}
                  frameClassName={styles.singleDocFrame}
                  imgClassName={styles.singleDocImg}
                />
              ))}
            </div>
          ) : (
            <div className={styles.evidenceGrid}>
              {item.outcome.gallery.map((evidence) => (
                <LightboxMedia
                  key={evidence.src}
                  src={evidence.src}
                  alt={evidence.alt}
                  label={evidence.label}
                  frameClassName={styles.evidenceFrame}
                  imgClassName={styles.evidenceImg}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
