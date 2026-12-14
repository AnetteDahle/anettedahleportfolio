# Strapi content model

Drop-in content types for a self-hosted **Strapi v5** instance that powers this portfolio.

## Install

1. Create a Strapi project on your own server (`npx create-strapi@latest cms`), ideally backed by PostgreSQL.
2. Copy `strapi/src/api/*` and `strapi/src/components/*` from this repo into the Strapi project's `src/` folder and restart Strapi. The admin panel now shows **Project**, **Credential**, **Skill** and **Profile**.
3. **Settings → API Tokens** → create a *Read-only* token.
4. In Netlify, set these environment variables for the site:
   - `STRAPI_URL` — public base URL of Strapi, e.g. `https://cms.example.com`
   - `STRAPI_API_TOKEN` — the read-only token
   - `STRAPI_MEDIA_URL` — only if uploads live on another host (S3, Cloudinary…)
   - `STRAPI_WEBHOOK_SECRET` — any long random string
5. **Settings → Webhooks** → add `https://<your-site>/api/revalidate`, header `x-webhook-secret: <STRAPI_WEBHOOK_SECRET>`, events *Entry publish / unpublish / delete* and *Media update*. Published changes then appear on the site within seconds.

## Fields

| Type | Fields |
|---|---|
| Project (collection) | title, slug, category (`web`·`infrastructure`·`tools`·`academic`), year, summary, body (blank lines = paragraphs), role, stack (JSON array of strings), repoUrl, liveUrl, featured, cover (image) |
| Credential (collection) | title, issuer, category (`certification`·`education`), issued (date), credentialId, verifyUrl, description, skills (JSON array), image (scan/photo of the certificate) |
| Skill (collection) | name, group (`languages`·`frameworks`·`infrastructure`·`practice`), level (1–5) |
| Profile (single type) | name, role, location, timezone, availability, headline (wrap words in `*asterisks*` for the italic accent), intro, bio, email, socials (repeatable: platform, label, handle, url), portrait |

Upload certificate images at full resolution — the site resizes them and serves AVIF/WebP through Netlify Image CDN.
