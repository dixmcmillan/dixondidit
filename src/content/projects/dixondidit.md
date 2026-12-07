---
title: dixondidit.com
summary: This site. A static Astro site on Cloudflare Workers, built in the open.
status: active
started: 2026-12-07
repo: https://github.com/dixmcmillan/dixondidit
tags: [Astro, Cloudflare Workers]
---

## Why I built it

I build a lot of small things, and most of them never get written down. This site gives each one a page that says what it does, why it exists, and where the code lives.

## How it works

- **Static pages.** Astro builds every page ahead of time. There is no database and no server code.
- **Content in Markdown.** Each project and post is a Markdown file with typed frontmatter, checked at build time.
- **Cloudflare Workers.** The built pages are served as static assets from a Worker.

## Where it's headed

Feeds and share previews come next, then the first real project write-ups.
