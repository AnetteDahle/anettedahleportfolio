# Anette Dahle — Portfolio

A personal portfolio for a developer with an IT-operations background, built around one idea: **an archive**. Projects are filed in a numbered index, certifications and diplomas hang like catalogued plates in a gallery, and everything frequently edited lives in a self-hosted Strapi CMS.

## Pages

- **/** — headline hero, skills marquee, featured work index, credentials teaser
- **/projects** — full project index, filterable by category (Web apps · Infrastructure · Tools & CLI · Academic), with cursor-following cover previews
- **/projects/[slug]** — case study with specs sidebar, stack and links
- **/credentials** — image gallery of certifications and education with filters and a keyboard-navigable lightbox (credential ID, verify link)
- **/about** — bio, skills grouped by category with proficiency meters, and a timeline of school and certifications
- **/contact** — copy-to-clipboard email, social links, and a contact form (Netlify Forms)

## Stack

- **Next.js 16** (App Router, TypeScript, React Server Components), deployed on Netlify
- **Strapi v5** (self-hosted, REST API) for projects, credentials, skills and profile — with built-in sample content as fallback
- **Netlify Image CDN** via `next/image` — every image is resized and served as AVIF/WebP
- **Netlify Forms** for the contact form
- Plain CSS design system (`src/app/globals.css`); fonts: Instrument Serif, Schibsted Grotesk, JetBrains Mono

## Running locally

```bash
npm install
netlify dev        # or: npm run dev
```

Without any environment variables the site renders the sample content in `src/lib/fixtures.ts`. To read from Strapi, copy `.env.example` to `.env` and fill in `STRAPI_URL` and `STRAPI_API_TOKEN`.

## Connecting Strapi

Strapi needs a long-running Node server and a database, so it runs on your own host (VPS, Docker, Render, Railway, Strapi Cloud…) and this site reads from it. The ready-made content types are in [`strapi/`](./strapi/README.md) — copy them into your Strapi project, create a read-only API token, set the env vars in Netlify, and add the revalidation webhook so publishing in Strapi updates the site within seconds.

## Next steps

- Replace the sample bio, socials, projects and certificate images with real ones (in Strapi, or in `src/lib/fixtures.ts`)
- Add a portrait in the Strapi profile (the About page shows a monogram until then)
- Set up an email notification for contact form submissions in Netlify
