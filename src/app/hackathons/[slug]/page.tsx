import { Meta, Schema } from "@once-ui-system/core";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HackathonDetailContent } from "@/components/hackathons/HackathonDetailContent";
import { about, baseURL, person } from "@/resources";
import { HACKATHON_CASES, hackathonsSection } from "@/resources/hackathons";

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

  return (
    <HackathonDetailContent slug={slug}>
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
    </HackathonDetailContent>
  );
}
