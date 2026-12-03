import { Meta, Schema } from "@once-ui-system/core";
import { HackathonsIndexContent } from "@/components/hackathons/HackathonsIndexContent";
import { about, baseURL, person } from "@/resources";
import { hackathonsSection } from "@/resources/hackathons";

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
    <HackathonsIndexContent>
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
    </HackathonsIndexContent>
  );
}
