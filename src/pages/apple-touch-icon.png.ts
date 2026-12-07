import type { APIRoute } from "astro";
import { renderTouchIcon } from "../lib/og";

// Home screen icon for iOS, also read by some link previews.
export const GET: APIRoute = async () =>
  new Response(await renderTouchIcon(), { headers: { "Content-Type": "image/png" } });
