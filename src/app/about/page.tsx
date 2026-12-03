import { Meta, Schema } from "@once-ui-system/core";
import { AboutPageContent } from "@/components/about/AboutPageContent";
import { about, baseURL, person } from "@/resources";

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
    <AboutPageContent>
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
    </AboutPageContent>
  );
}
