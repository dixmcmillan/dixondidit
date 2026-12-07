import { readFile } from "node:fs/promises";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

// Build-time share images and icons in the Calling Card palette. Endpoints under src/pages
// call these during `astro build`, which writes the results to dist/ as static files.

const color = { bg: "#0f1326", text: "#eef0fa", soft: "#a2a9c9", coral: "#ff7a5c" };

// Inter, read from node_modules at build time. Satori embeds glyphs as paths, so viewers need no fonts.
const loadFont = async (weight: 400 | 700) => ({
  name: "Inter",
  weight,
  data: await readFile(`node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`),
});
const fonts = Promise.all([loadFont(400), loadFont(700)]);

// A satori element: the React-element shape, without needing JSX.
type Node = { type: string; props: { style?: Record<string, unknown>; children?: Child | Child[] } };
type Child = Node | string;
const el = (style: Record<string, unknown>, ...children: Child[]): Node => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});

// The coral "D" monogram, matching src/components/Avatar.astro.
const monogram = (size: number) =>
  el(
    { width: size, height: size, borderRadius: size / 2, background: color.coral, color: color.bg, fontSize: size * 0.48, fontWeight: 700, alignItems: "center", justifyContent: "center" },
    "D",
  );

async function svg(node: Node, width: number, height: number) {
  return satori(node as Parameters<typeof satori>[0], { width, height, fonts: await fonts });
}

function png(svgText: string) {
  return new Uint8Array(new Resvg(svgText).render().asPng());
}

export type Card = { eyebrow: string; title: string; summary: string };

// A 1200x630 Open Graph image: wordmark, eyebrow, title, summary, and the domain.
export async function renderCard({ eyebrow, title, summary }: Card) {
  const node = el(
    { width: "100%", height: "100%", boxSizing: "border-box", flexDirection: "column", justifyContent: "space-between", padding: 72, background: color.bg, color: color.text, fontFamily: "Inter" },
    el(
      { alignItems: "center", gap: 20 },
      monogram(64),
      el({ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }, "dixon", el({ color: color.coral }, "did"), "it"),
    ),
    el(
      { flexDirection: "column" },
      el({ fontSize: 24, fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase", color: color.soft }, eyebrow),
      el({ display: "block", marginTop: 14, fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, lineClamp: 2 }, title),
      el({ display: "block", marginTop: 22, fontSize: 30, lineHeight: 1.4, color: color.soft, lineClamp: 2 }, summary),
    ),
    el({ fontSize: 24, color: color.soft }, "dixondidit.com"),
  );
  return png(await svg(node, 1200, 630));
}

// The monogram alone as an SVG, for the browser tab icon.
export function renderFavicon() {
  return svg(monogram(64), 64, 64);
}

// A 180x180 PNG for iOS home screens and link previews that read apple-touch-icon.
export async function renderTouchIcon() {
  return png(await svg(el({ width: "100%", height: "100%", background: color.bg, alignItems: "center", justifyContent: "center" }, monogram(140)), 180, 180));
}
