import { notFound } from "next/navigation";
import {
  EXPERIENCES_I18N,
  ExperienceDetailView,
} from "@/components/about/ExperienceDetailView";

export function generateStaticParams() {
  return Object.keys(EXPERIENCES_I18N).map((slug) => ({ slug }));
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!(slug in EXPERIENCES_I18N)) notFound();

  return <ExperienceDetailView slug={slug as keyof typeof EXPERIENCES_I18N} />;
}
