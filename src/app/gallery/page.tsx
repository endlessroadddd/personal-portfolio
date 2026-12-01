import Link from "next/link";
import { Meta, Schema } from "@once-ui-system/core";
import GalleryView from "@/components/gallery/GalleryView";
import { baseURL, gallery, person } from "@/resources";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: gallery.title,
    description: gallery.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(gallery.title)}`,
    path: gallery.path,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function Gallery() {
  return (
    <div className="b-section-page">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={gallery.title}
        description={gallery.description}
        path={gallery.path}
        image={`/api/og/generate?title=${encodeURIComponent(gallery.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${gallery.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* 04 / GALLERY Header Card — Version B soft sage .cool surface */}
      <section className="b-card-surface b-surface-cool">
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
              <Link href="/work" className="b-ghost-pill">
                Work ↗
              </Link>
              <Link href="/blog" className="b-ghost-pill">
                Blog ↗
              </Link>
            </div>
          </div>

          <span className="b-index-label">04 / GALLERY · {gallery.images.length} FRAMES</span>
          <h1 className="b-display-title">{gallery.title}</h1>
          <p className="b-lead-copy">
            {gallery.description} — click any photo to inspect it full-screen.
          </p>
        </div>
      </section>

      <section className="b-card-surface">
        <div className="b-inner-wrap">
          <GalleryView />
        </div>
      </section>
    </div>
  );
}
