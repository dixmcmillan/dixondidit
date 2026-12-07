import type { APIRoute, InferGetStaticPropsType } from "astro";
import { formatDate, getPosts, getProjects, statusLabel } from "../../lib/content";
import { renderCard, type Card } from "../../lib/og";
import { site } from "../../site";

// One share image per page, at /og/<page path>.png ("index" for home). Base.astro links each page to
// its image by path, so a new page needs a card here too.
export async function getStaticPaths() {
  const pages: { page: string; card: Card }[] = [
    { page: "index", card: { eyebrow: site.name, title: "Hi, I'm Dixon.", summary: `${site.tagline} Projects, writing, and how to get in touch.` } },
    { page: "about", card: { eyebrow: "About", title: site.name, summary: "Who I am, what I am working on now, and how to reach me." } },
    { page: "projects", card: { eyebrow: "Projects", title: "Things I am building", summary: "Everything I am building or have built, newest first." } },
    { page: "writing", card: { eyebrow: "Writing", title: "Notes from the workshop", summary: "Shorter notes on what I learned along the way, newest first." } },
  ];
  for (const project of await getProjects()) {
    const { title, summary, status } = project.data;
    pages.push({ page: `projects/${project.id}`, card: { eyebrow: `Project · ${statusLabel(status)}`, title, summary } });
  }
  for (const post of await getPosts()) {
    const { title, summary, date } = post.data;
    pages.push({ page: `writing/${post.id}`, card: { eyebrow: `Writing · ${formatDate(date)}`, title, summary } });
  }
  return pages.map(({ page, card }) => ({ params: { page }, props: card }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) =>
  new Response(await renderCard(props), { headers: { "Content-Type": "image/png" } });
