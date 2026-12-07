# dixondidit

Personal showcase site for dixondidit.com. See README.md for the plan.

## Stack

Astro (static output), Tailwind, TypeScript, deployed as a Cloudflare Worker
serving static assets. No database, no server code until a feature needs it.

## Rules

- Content lives in Astro content collections as Markdown or MDX with typed
  frontmatter. Pages stay dumb; schema and helpers hold the logic.
- Design: dark mode, true black background, white primary text,
  information-dense, no decorative chrome, no em dashes in copy, no
  continuously repainting animations.
- Copy about Dixon's projects must be true and supportable from the project
  itself. Never publish details from private repos (hosts, IPs, secrets,
  client or household data) without Dixon's sign-off.
- Deploys to `*.workers.dev` previews are fine. The custom domain, DNS
  records, and zone settings for dixondidit.com are production: ask first.
  The iCloud mail records (MX, SPF, DKIM, `apple-domain` TXT) must never
  change.
