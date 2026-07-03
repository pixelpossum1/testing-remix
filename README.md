# Devil Digital — Sanity CMS Site

This project replaces the Remixer static export with an editable **React + Sanity** stack.

## Structure

| Folder | Purpose |
|--------|---------|
| `web/` | Vite + React frontend (fetches content from Sanity) |
| `studio/` | Sanity Studio for editing text and images |
| `legacy/` | Original Remixer FTP export (reference only) |
| `extracted-*.json` | Content migrated from the old site bundle |

## Prerequisites

- Node.js 20+ (Node 22 recommended)
- A [Sanity](https://www.sanity.io/) account

## 1. Create a Sanity project

1. Go to [sanity.io/manage](https://www.sanity.io/manage) and create a new project.
2. Create an API token with **Editor** permissions.

## 2. Configure environment

```bash
cp .env.example studio/.env
cp web/.env.example web/.env.local
```

Edit both files and set:

- `SANITY_STUDIO_PROJECT_ID` / `VITE_SANITY_PROJECT_ID` — your project ID
- `SANITY_API_TOKEN` — editor token (studio + seed only)
- `VITE_CONTACT_FORM_ENDPOINT` — optional Formspree URL for the contact form

## 3. Install dependencies

```bash
pnpm install
```

If you don't have pnpm, install it: `npm install -g pnpm`

## 4. Seed content from the old site

This uploads all images from the Remixer CDN into Sanity and creates editable documents:

```bash
pnpm seed
```

## 5. Run locally

**Frontend** (http://localhost:5173):

```bash
pnpm dev
```

**Sanity Studio** (http://localhost:3333):

```bash
pnpm dev:studio
```

## Editing content

Open the studio and edit:

- **Site settings** — brand, contact details, footer
- **Home / About / Pricing / Contact pages** — page copy and images
- **Portfolio projects** — case studies, hero images, screenshots

Changes publish immediately to the live API (no rebuild needed in dev; rebuild for static deploy).

## Deploy

**Frontend:** Build and deploy `web/dist` to Netlify, Vercel, Cloudflare Pages, etc.

```bash
pnpm build
```

Set `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` in your host's environment variables.

**Studio:** Deploy Sanity Studio:

```bash
cd studio && pnpm deploy
```

## CORS (required for production)

Sanity blocks browser requests from domains that aren't on an allowlist. For local dev, the Vite proxy handles this automatically.

When you deploy, add your live URL in [Sanity Manage](https://www.sanity.io/manage) → your project → **API** → **CORS origins**:

- `http://localhost:5173` (optional if using the dev proxy)
- `https://your-production-domain.com`

## Contact form

Without `VITE_CONTACT_FORM_ENDPOINT`, the form falls back to `mailto:`. For production, use [Formspree](https://formspree.io/) or similar and set the endpoint URL.
