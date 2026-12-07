# dixondidit

Personal showcase site for dixondidit.com. See README.md for the plan.

## Stack

Astro (static output), Tailwind, TypeScript, deployed as a Cloudflare Worker
serving static assets. No database, no server code until a feature needs it.

## Rules

- Content lives in Astro content collections as Markdown or MDX with typed
  frontmatter. Pages stay dumb; schema and helpers hold the logic.
- Design: match the picked mock, `docs/design/calling-card.html` (direction L
  from issue #2). Midnight indigo background, soft white text, coral as the
  one accent, teal only on timeline markers. Dixon picked this over his
  global true-black default for this site.
- Calm first: a stranger learns who Dixon is, the one thing he is building
  now, and how to reach him before anything else. Home holds at most 4
  sections, 3 projects, and 2 posts; the rest sits one click away.
- Copy uses commas, periods, and colons in place of em dashes. Motion is
  limited to hover and focus state changes.
- Copy about Dixon's projects must be true and supportable from the project
  itself. Never publish details from private repos (hosts, IPs, secrets,
  client or household data) without Dixon's sign-off.
- Deploys to `*.workers.dev` previews are fine. The custom domain, DNS
  records, and zone settings for dixondidit.com are production: ask first.
  The iCloud mail records (MX, SPF, DKIM, `apple-domain` TXT) must never
  change.
