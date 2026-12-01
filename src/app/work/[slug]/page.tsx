import Link from "next/link";
import { notFound } from "next/navigation";
import "katex/dist/katex.min.css";
import { getPosts } from "@/utils/utils";
import { canViewPath } from "@/utils/pageAccessServer";
import {
  Meta,
  Schema,
  AvatarGroup,
  Column,
  Heading,
  Media,
  Text,
  SmartLink,
  Row,
  Line,
} from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { ScrollToHash, CustomMDX } from "@/components";
import { Metadata } from "next";
import { Projects } from "@/components/work/Projects";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "work", "projects"]);
  const post = posts.find((p) => p.slug === slugPath);

  if (!post) return {};

  const metadata = Meta.generate({
    title: post.metadata.title,
    description: post.metadata.summary,
    baseURL: baseURL,
    image: post.metadata.image || `/api/og/generate?title=${post.metadata.title}`,
    path: `${work.path}/${post.slug}`,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const post = getPosts(["src", "app", "work", "projects"]).find((p) => p.slug === slugPath);

  if (!post) {
    notFound();
  }

  if (!(await canViewPath(`${work.path}/${post.slug}`))) {
    return null;
  }

  const avatars =
    post.metadata.team?.map((member) => ({
      src: member.avatar,
      "aria-label": member.name,
    })) || [];

  return (
    <div className="b-section-page">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${work.path}/${post.slug}`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={
          post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
        }
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <article className="b-card-surface">
        <div className="b-inner-wrap">
          <div className="b-section-nav-row">
            <Link href="/work" className="b-violet-pill">
              &lt;- Back to Work
            </Link>
            <Link href="/" className="b-ghost-pill">
              Home
            </Link>
          </div>

          <Column maxWidth="m" horizontal="center" gap="l" style={{ margin: "0 auto" }}>
            <Column maxWidth="s" gap="12" horizontal="center" align="center">
              <span className="b-index-label">CASE STUDY</span>
              <Text variant="body-default-xs" onBackground="neutral-weak">
                {post.metadata.publishedAt && formatDate(post.metadata.publishedAt)}
              </Text>
              <Heading variant="display-strong-m" align="center">
                {post.metadata.title}
              </Heading>
            </Column>

            <Row marginBottom="16" horizontal="center">
              <Row gap="16" vertical="center">
                {post.metadata.team && <AvatarGroup reverse avatars={avatars} size="s" />}
                <Text variant="label-default-m" onBackground="brand-weak">
                  {post.metadata.team?.map((member, idx) => (
                    <span key={idx}>
                      {idx > 0 && (
                        <Text as="span" onBackground="neutral-weak">
                          ,{" "}
                        </Text>
                      )}
                      <SmartLink href={member.linkedIn}>{member.name}</SmartLink>
                    </span>
                  ))}
                </Text>
              </Row>
            </Row>

            {post.metadata.images.length > 0 && (
              <Media
                priority
                aspectRatio="16 / 9"
                radius="l"
                alt={post.metadata.title}
                src={post.metadata.images[0]}
              />
            )}

            <Column style={{ margin: "auto" }} as="div" maxWidth="xs" fillWidth>
              <CustomMDX source={post.content} />
            </Column>

            <Column fillWidth gap="32" horizontal="center" marginTop="40">
              <Line maxWidth="40" />
              <Heading as="h2" variant="heading-strong-xl">
                Related projects
              </Heading>
              <Projects exclude={[post.slug]} range={[2]} />
            </Column>
          </Column>
          <ScrollToHash />
        </div>
      </article>
    </div>
  );
}
