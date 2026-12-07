# dixondidit.com

Dixon's showcase: the projects and ideas I'm working on, written up so people
can find them, follow along, and get in touch. Separate from the training
business at trainwithdixon.

## Develop

Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # astro check, then static build into dist/
npm run preview  # build, then serve dist/ through wrangler dev
npm run deploy   # build, then wrangler deploy to the *.workers.dev preview
```

Deploying needs `npx wrangler login` once. The Worker only serves the static
`dist/` output; there is no server code.

## Content

Projects live in `src/content/projects/<slug>.md` and posts in
`src/content/posts/<slug>.md`. The frontmatter schemas are in
`src/content.config.ts`; a missing or unknown field fails the build. Set
`draft: true` to see an entry in `npm run dev` while keeping it out of
`npm run build`. Contact details live in `src/site.ts`.

## Game plan

1. **Scaffold.** Static Astro site on Cloudflare Workers (static assets, no
   database), Tailwind, TypeScript, CI that builds and type-checks.
2. **Design.** Several static mocks of home, a project page, and a post.
   Dixon picks one before any layout is built.
3. **Content model.** Content collections for projects and posts; pages for
   home, projects, writing, and about/now.
4. **Feeds and meta.** RSS, sitemap, Open Graph images, favicon.
5. **First content.** Draft write-ups for the first handful of projects and a
   hello post, in Dixon's voice, for him to edit.
6. **Launch.** Point dixondidit.com and www at the Worker, clear stale DNS,
   keep iCloud mail working.
7. **Tell people.** Link the site from GitHub, LinkedIn, and the places I
   already show up. Keep a light posting habit.

Work is tracked as GitHub issues; each has **Context**, **Done when**, **Stop
and ask if**, and **Blocked by** where relevant.

## Domain notes (checked 2026-12-07)

- Registered at Cloudflare, expires 2027-03-14. Zone is on Dixon's Cloudflare
  account.
- Apex and `www` A records are proxied to a dead origin (522). `copyparty`
  CNAME points at a dead tunnel (530). Nothing in homelab uses them; homelab
  only uses `dixondidit` as the Proxmox hostname and a launchd label prefix.
- **Mail is live:** iCloud custom domain (MX `mx01/mx02.mail.icloud.com`,
  SPF, `sig1._domainkey` DKIM, `apple-domain` TXT). Never touch these.
