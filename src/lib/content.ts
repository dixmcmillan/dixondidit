import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;
export type Post = CollectionEntry<"posts">;

// Drafts render in `astro dev` and are left out of `astro build`.
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

// The project a post names in `project`, if it is visible. A name with no matching project fails the build.
export async function getRelatedProject(post: Post) {
  if (!post.data.project) return undefined;
  const project = await getEntry(post.data.project);
  if (!project) throw new Error(`Post "${post.id}" names project "${post.data.project.id}", which does not exist.`);
  return visible(project) ? project : undefined;
}

// All visible projects, most recently started first.
export async function getProjects() {
  const projects = await getCollection("projects", visible);
  return projects.sort((a, b) => b.data.started.valueOf() - a.data.started.valueOf());
}

// All visible posts, newest first.
export async function getPosts() {
  const posts = await getCollection("posts", visible);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Formats a frontmatter date as "Dec 7, 2026". Frontmatter dates parse as UTC midnight.
export function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

// "active" -> "Active".
export function statusLabel(status: Project["data"]["status"]) {
  return status[0].toUpperCase() + status.slice(1);
}

// One row in a timeline list: the home "Lately" stream, /projects, and /writing.
// Pass `mixed` when projects and posts share the list, so each row names its kind.
export type StreamItem = { when: string; title: string; href: string; summary: string; draft: boolean };

export function projectItem(project: Project, mixed = false): StreamItem {
  const status = statusLabel(project.data.status);
  return {
    when: mixed ? `${status} · Project` : `${status} · Started ${formatDate(project.data.started)}`,
    title: project.data.title,
    href: `/projects/${project.id}/`,
    summary: project.data.summary,
    draft: project.data.draft,
  };
}

export function postItem(post: Post, mixed = false): StreamItem {
  const date = formatDate(post.data.date);
  return {
    when: mixed ? `${date} · Writing` : date,
    title: post.data.title,
    href: `/writing/${post.id}/`,
    summary: post.data.summary,
    draft: post.data.draft,
  };
}

// Home "Lately": up to 2 posts and 2 more active projects, newest first. The Now
// project is left out, so home shows at most 3 projects in all.
// A project sorts by its start date, a post by its publish date.
export async function getLately() {
  const posts = (await getPosts()).slice(0, 2);
  const now = await getNowProject();
  const projects = (await getProjects()).filter((p) => p.data.status === "active" && p.id !== now?.id).slice(0, 2);
  return [
    ...posts.map((post) => ({ at: post.data.date, item: postItem(post, true) })),
    ...projects.map((project) => ({ at: project.data.started, item: projectItem(project, true) })),
  ]
    .sort((a, b) => b.at.valueOf() - a.at.valueOf())
    .map(({ item }) => item);
}

// The project shown in the home and about "Now" note: the most recently started active one.
export async function getNowProject() {
  return (await getProjects()).find((p) => p.data.status === "active");
}
