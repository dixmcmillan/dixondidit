import type { APIRoute } from "astro";
import { renderFavicon } from "../lib/og";

// Browser tab icon: the coral "D" monogram.
export const GET: APIRoute = async () =>
  new Response(await renderFavicon(), { headers: { "Content-Type": "image/svg+xml" } });
