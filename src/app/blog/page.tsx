import { Meta, Schema } from "@once-ui-system/core";
import { BlogIndexContent } from "@/components/blog/BlogIndexContent";
import { about, baseURL, blog, person } from "@/resources";
import { getPosts } from "@/utils/utils";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: `${blog.title} – ${person.name}`,
    description: blog.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(blog.title)}`,
    path: blog.path,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function BlogPage() {
  const posts = getPosts(["src", "app", "blog", "posts"]).map((post) => ({
    slug: post.slug,
    metadata: {
      title: post.metadata.title,
      subtitle: post.metadata.subtitle,
      summary: post.metadata.summary,
      publishedAt: post.metadata.publishedAt,
      image: post.metadata.image,
      tag: post.metadata.tag,
      order: post.metadata.order,
      category: post.metadata.category,
      focusArea: post.metadata.focusArea,
      link: post.metadata.link,
      externalLinkLabel: post.metadata.externalLinkLabel,
      visualTheme: post.metadata.visualTheme,
    },
  }));

  return (
    <BlogIndexContent posts={posts}>
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        title={`${blog.title} – ${person.name}`}
        description={blog.description}
        path={blog.path}
        image={`/api/og/generate?title=${encodeURIComponent(blog.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
    </BlogIndexContent>
  );
}
