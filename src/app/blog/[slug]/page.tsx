import { CustomMDX, ScrollToHash } from "@/components";
import { BlogPostContent } from "@/components/blog/BlogPostContent";
import { about, baseURL, blog, person } from "@/resources";
import { canViewPath } from "@/utils/pageAccessServer";
import { getPosts } from "@/utils/utils";
import { Meta, Schema } from "@once-ui-system/core";
import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "blog", "posts"]);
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

  const posts = getPosts(["src", "app", "blog", "posts"]);
  const post = posts.find((p) => p.slug === slugPath);

  if (!post) return {};

  const metadata = Meta.generate({
    title: `${post.metadata.title} – ${person.name}`,
    description: post.metadata.summary,
    baseURL: baseURL,
    image:
      post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`,
    path: `${blog.path}/${post.slug}`,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const allPosts = getPosts(["src", "app", "blog", "posts"]);
  const currentIdx = allPosts.findIndex((p) => p.slug === slugPath);
  const post = currentIdx >= 0 ? allPosts[currentIdx] : undefined;

  if (!post) {
    notFound();
  }

  if (!(await canViewPath(`${blog.path}/${post.slug}`))) {
    return null;
  }

  const prevPost =
    currentIdx > 0
      ? { slug: allPosts[currentIdx - 1].slug, title: allPosts[currentIdx - 1].metadata.title }
      : null;
  const nextPost =
    currentIdx < allPosts.length - 1
      ? { slug: allPosts[currentIdx + 1].slug, title: allPosts[currentIdx + 1].metadata.title }
      : null;
  const displayIndex = String(post.metadata.order ?? currentIdx + 1).padStart(2, "0");

  return (
    <>
      <BlogPostContent
        post={{
          slug: post.slug,
          displayIndex,
          title: post.metadata.title,
          subtitle: post.metadata.subtitle,
          summary: post.metadata.summary,
          publishedAt: post.metadata.publishedAt,
          image: post.metadata.image,
          tag: post.metadata.tag,
          category: post.metadata.category,
          focusArea: post.metadata.focusArea,
          sourceLabel: post.metadata.sourceLabel,
          link: post.metadata.link,
          externalLinkLabel: post.metadata.externalLinkLabel,
          visualTheme: post.metadata.visualTheme,
          takeaways: post.metadata.takeaways,
        }}
        prevPost={prevPost}
        nextPost={nextPost}
        schemaNode={
          <Schema
            as="blogPosting"
            baseURL={baseURL}
            path={`${blog.path}/${post.slug}`}
            title={post.metadata.title}
            description={post.metadata.summary}
            datePublished={post.metadata.publishedAt}
            dateModified={post.metadata.publishedAt}
            image={
              post.metadata.image ||
              `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
            }
            author={{
              name: person.name,
              url: `${baseURL}${about.path}`,
              image: `${baseURL}${person.avatar}`,
            }}
          />
        }
        mdxBody={<CustomMDX source={post.content} />}
      />
      <ScrollToHash />
    </>
  );
}
