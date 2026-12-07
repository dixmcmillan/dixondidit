import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per project in src/content/projects. The file name is the URL slug.
// A frontmatter field that does not match this schema fails `astro build`.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string(),
    status: z.enum(["active", "paused", "shipped", "retired"]),
    started: z.coerce.date(),
    repo: z.url().optional(),
    live: z.url().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// One Markdown file per post in src/content/posts. `project` is the slug of a related project.
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    project: reference("projects").optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, posts };
