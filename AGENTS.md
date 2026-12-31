# ConvertOcean — agent instructions

Client-side file-converter site. Astro + Cloudflare Workers, 66 tools, MIT and
public. Identical copies of this file are `AGENTS.md`, `CLAUDE.md` and
`GEMINI.md` — edit all three together.

## Skills

**Always:**

- `astro` — the framework this site is built in. Components, pages, routing,
  config, build.
- `web-design-guidelines` — run against any UI change before shipping it.

**By task:**

- `cloudflare` — deploys, `wrangler.toml`, redirects, caching, 404 handling.
  It fetches real Cloudflare docs rather than recalling them. The empty-404
  bug (a missing `not_found_handling`) was exactly its problem class, and it
  was installed the whole time it went unused.
- `seo-audit` — technical SEO diagnosis. Traffic is the stated #1 goal.
- `aeo` — answer-engine optimization: being cited by ChatGPT, Perplexity and
  Gemini. Every tool page carries a quick-answer block written to be quoted
  verbatim, so their accuracy is a ranking surface, not just copy.
- `frontend-design` — visual direction when building or reshaping UI. The
  standing brief is that it must not read as templated.

**Do not go looking for `tailwind-4-docs`.** It is not installed and this
project has no Tailwind. Earlier versions of this file named it, which sent
every session hunting for a skill that does not exist.

## Styling: hand-written CSS, no framework

Dependencies are `astro` and `@astrojs/sitemap`. That is the whole list.

Styling is a custom-property token system in `src/styles/theme.css`: raw
palette `--p-*` → semantic `--colors-*` → per-band overrides. This already does
what Tailwind's `@theme` would, without the dependency. **Do not add Tailwind**
— resolve colours and spacing through the existing tokens instead.

`DESIGN.md` is the design reference for this project.

### The scoped-CSS trap

Astro's scoped styles silently no-op on `set:html` children, on `<html>`
ancestors, and on **any element built at runtime** — `createElement` plus
`className`, or a chunk of `innerHTML` — because the `data-astro-cid-*`
attribute Astro scopes against only lands on elements written in the template.
Six rounds of live bugs, the sixth being 44 rules across 12 components that had
never applied to anything (`/split-pdf/`'s page thumbnails among them).

Fix it with `:global(...)` around the affected selector, keeping the rest of the
block scoped, or `<style is:global>` with a per-component class prefix when
effectively all the UI is runtime-built. **`scripts/tests/scoped-css.test.mjs`
now fails on any new instance**, so this is enforced rather than remembered.

Read every declaration before reviving a rule that looks dead — it may be dead
on purpose, and it may be hiding a second bug. Those `/split-pdf/` rules also
carried a font dropped in the Satoshi migration.

## Non-negotiables

- **Conversion runs in the browser. Never propose server-side conversion.**
  Privacy plus the open-source repo is the entire USP. The fidelity ceiling
  that choice imposes gets disclosed, not hidden.
- **Never tell users they "upload" anything.** The site's promise is that
  nothing leaves their machine. Describing what competitors do, or our own
  "we never upload" claims, are the exceptions.
- **Run `npm run fidelity` before calling any converter fixed.** It drives the
  real tool pages with torture fixtures. Unit tests live in `scripts/tests/`.
  After a deploy, `node scripts/fidelity/verify-live.mjs` confirms production
  serves what the repo says — and if you changed a tool, add a check for it,
  or a green run is only re-verifying the previous batch.
- **Approval and deployment are separately authorized.** Build on a branch,
  report, wait. A bare "approve" is not permission to deploy; "approve and
  deploy" is the full sequence including live verification and a dated entry
  in `SEO-ROADMAP.md`.

## How work runs (lead + read-only workers)

Hierarchy: **Kavya** approves scope and deployment → **lead** (the main
session) owns the plan, every file edit, integration and the final report →
**workers** are read-only and return condensed findings. OpenCode defines
these in `.opencode/agents/` (`site-lead` primary; `/new-tool`, `/update`,
`/fix` commands). Other harnesses follow the same roles.

- Only the lead edits. Parallel writers on shared data files (`guides.ts`,
  `seo-content.ts`, `theme.css`, components) conflict and lose context.
- Workers are used only for independent, bounded, read-heavy work:
  - `explore` (built-in) — find files, trace data flow, map every surface.
  - `researcher` — web facts with primary-source URLs and dates.
  - `content-auditor` — page copy/SEO/i18n against implementation and rules.
  - `verifier` — runs checks and reports every `FAIL` line verbatim.
  - `reviewer` — independent diff review against the non-negotiables and
    known traps in this file.
- Skip workers for a small one-file change; a worker costs a fresh context
  and roughly an order of magnitude more tokens than doing the lookup inline.
  Use them when work is parallelizable or would flood the lead's context.
- Give each worker exact scope, paths, commands and the output contract.
  Launch independent workers together. Check material claims before acting.

### New tool

1. Confirm real demand/keyword data (supplied or in repo/scratch; never
   invented) and no cannibalization with an existing tool or guide.
2. Map every surface with `explore`: tool/component pattern, data registry,
   `seo-content`, UI/runtime strings and content in en/pt/id, keyword lists,
   category hub, guide cards, `Footer.astro`, `sitemap.astro`, homepage
   seo-links, redirects, `verify-live` rows, tests/fidelity recipe, title/meta
   /H1/FAQ/quick answer.
3. Lead builds the tool and localized pages and wires all surfaces; add the
   missing test/check for new behavior.
4. `verifier` + `reviewer` in parallel; lead fixes findings and re-runs the
   affected gate. Report; wait for approval; deploy only when authorized.

### Update (content, guide, SEO)

1. Audit affected pages with `content-auditor`/`explore`; check current
   priorities in `SEO-ROADMAP.md` and keyword/schedule rules.
2. Fact-check new claims with `researcher`; cite primary sources and date;
   describe test material honestly; never write a guide a tool page answers.
3. Lead edits en/pt/id as applicable; new guide: `publishOn`, original/
   translation/standalone hreflang rule, `SCHEDULE` row in `verify-live.mjs`;
   wire every hardcoded link surface.
4. Verify, review, report for approval (same gate as above).

### Fix (bug or regression)

1. Reproduce first with `explore`/a test; add the failing test or
   `verify-live` row when coverage is missing.
2. Fix the root cause; if visible behavior changes, update user-facing copy in
   all locales. Converter fixes still require `npm run fidelity`.
3. Verify + `reviewer`; report evidence; approval then deploy.

## Scheduled guides and the daily publisher

Guides publish themselves. Each guide has `publishOn: 'YYYY-MM-DD'`;
`src/data/publish.ts` leaves it out of the build (page, links, sitemap,
hreflang) until that date. `.github/workflows/publish.yml` builds and deploys
`main` every day at 00:30 UTC and then runs `verify-live.mjs`; on the 1st and
15th it also commits `.github/heartbeat` so GitHub never disables the schedule.
**Run `git pull` before working** — the repo gains those commits on its own.

- **Where guides live:** English in `src/data/guides.ts`; Portuguese in
  `ptGuides` (`src/data/pt/index.ts`); Indonesian in `idGuides`
  (`src/data/id/index.ts`). A translation sets `en:` to the English slug and
  must not publish before that original. A locale-only guide sets
  `standalone` and joins no hreflang cluster.
- **Every new guide also goes in the `SCHEDULE` list in
  `scripts/fidelity/verify-live.mjs`** — the daily run checks each guide is
  live from its date and absent before it.
- **Test any date:** `CO_BUILD_DATE=2026-11-20 npm run build`, and the same
  variable for `verify-live.mjs` against a local server on port 4321.
- **Pick topics from keyword data, never from imagination,** and never one a
  tool page already answers (that competes with our own page). Verify every
  fact; describe test material honestly. Quality over count — thin AI-written
  content is the reason AdSense said "low value content".
- **Before deploying, read every `FAIL` line** of the local `verify-live.mjs`
  run. The 14 canonical/hreflang/redirect checks only pass on the real domain;
  anything else is a real failure.

`SEO-ROADMAP.md` is the living plan and the log of every deploy. It is kept
locally and deliberately not published; a fresh clone will not have it.
