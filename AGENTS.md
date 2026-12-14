# AGENTS.md

## What this is
Personal developer portfolio (Next.js 16 App Router on Netlify). Content comes from a self-hosted Strapi v5 when `STRAPI_URL` is set; otherwise from `src/lib/fixtures.ts`.

## Layout
- `src/app/` — routes: `/`, `/projects`, `/projects/[slug]`, `/credentials`, `/about`, `/contact`, `api/revalidate` (Strapi webhook → `revalidatePath('/', 'layout')`)
- `src/lib/cms.ts` — the **only** data access layer. Fetches Strapi REST (`/api/...`, v5 flat response shape), maps to the types in `src/lib/types.ts`, and falls back to fixtures on missing config or fetch errors. ISR window: 300 s, tag `strapi`.
- `src/lib/types.ts` — domain types plus the category/group label maps (`PROJECT_CATEGORIES`, `CREDENTIAL_CATEGORIES`, `SKILL_GROUPS`). Adding a category = add it here **and** to the enum in `strapi/src/api/*/schema.json`.
- `src/components/` — client components are marked `'use client'` (header, WorkList, ProjectExplorer, CredentialGallery, ContactForm, CopyEmail). Everything else is server-rendered.
- `strapi/` — drop-in Strapi content types (not built by Next; excluded in tsconfig).
- `public/img/` — sample covers and certificate photos (AI-generated placeholders).
- `public/__forms.html` — static skeleton for Netlify Forms detection. Field names must match `ContactForm.tsx` exactly; the form POSTs to `/__forms.html`.

## Conventions
- Images always go through `next/image` (→ Netlify Image CDN). Remote hosts are allowlisted in `next.config.ts` from `STRAPI_URL` / `STRAPI_MEDIA_URL`; allowed qualities are 60/75/85.
- Styling: single `src/app/globals.css` with CSS variables and BEM-ish class names. Palette: paper `#efe9df`, ink `#1c242b`, one accent `#d4532b`. Display type is Instrument Serif; `<em>` is styled as the italic accent.
- CMS text supports `*word*` for accent italics via `<Emph>`; long text fields are split into paragraphs on blank lines.
- Entrance animations use `.reveal` with a `--i` custom property for stagger; respect `prefers-reduced-motion`.
- Don't hand-roll `/.netlify/images` URLs; don't add persistence outside Strapi/Netlify primitives.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
