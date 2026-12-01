import Link from "next/link";
import { Meta, Schema } from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { Projects } from "@/components/work/Projects";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
    path: work.path,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function Work() {
  return (
    <div className="b-section-page">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* 02 / WORK Header Card — Version B dark + violet radial glow */}
      <section className="b-card-surface b-surface-dark">
        <div className="b-inner-wrap">
          <div className="b-section-nav-row">
            <Link href="/" className="b-ghost-pill">
              &lt;- Home
            </Link>
            <div className="b-section-pills">
              <Link href="/about" className="b-ghost-pill">
                About ↗
              </Link>
              <Link href="/hackathons" className="b-ghost-pill">
                比赛经历 ↗
              </Link>
              <Link href="/blog" className="b-ghost-pill">
                Blog ↗
              </Link>
              <Link href="/gallery" className="b-ghost-pill">
                Gallery ↗
              </Link>
            </div>
          </div>

          <span className="b-index-label">02 / WORK</span>
          <h1 className="b-display-title">{work.title}</h1>
          <p className="b-lead-copy">{work.description}</p>
        </div>
      </section>

      <div className="b-inner-wrap" style={{ paddingTop: "8px" }}>
        <Projects />
      </div>
    </div>
  );
}
