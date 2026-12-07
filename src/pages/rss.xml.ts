import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getPosts } from "../lib/content";
import { site } from "../site";

// RSS feed of published posts, newest first. Each item carries the post summary and links to the post.
export const GET: APIRoute = async (context) =>
  rss({
    title: "dixondidit",
    description: `Writing from ${site.name}. ${site.tagline}`,
    site: context.site!,
    items: (await getPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: `/writing/${post.id}/`,
      categories: post.data.tags,
    })),
  });
