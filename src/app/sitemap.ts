import { getPosts } from "@/utils/utils";
import { baseURL, routes as routesConfig } from "@/resources";
import { HACKATHON_CASES } from "@/resources/hackathons";

export default async function sitemap() {
  const blogs = getPosts(["src", "app", "blog", "posts"]).map((post) => ({
    url: `${baseURL}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const works = getPosts(["src", "app", "work", "projects"]).map((post) => ({
    url: `${baseURL}/work/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const hackathons = HACKATHON_CASES.map((item) => ({
    url: `${baseURL}/hackathons/${item.slug}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  const activeRoutes = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig],
  );

  const routes = activeRoutes.map((route) => ({
    url: `${baseURL}${route !== "/" ? route : ""}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  const featuredPages = [
    {
      url: `${baseURL}/work/sztu-blockchain`,
      lastModified: new Date().toISOString().split("T")[0],
    },
  ];

  return [...routes, ...featuredPages, ...hackathons, ...blogs, ...works];
}
