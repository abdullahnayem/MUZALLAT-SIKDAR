# MUZALLAT SIKDAR — website

Bilingual (English / Arabic RTL) corporate site for MUZALLAT SIKDAR, Kuwait: pergolas, car parking shades,
awnings, steel structures and stage doors.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · next-intl · lucide-react. See `PLAN.md` for the build plan.

## Run

```bash
npm install
npm run dev          # http://localhost:3000/en
npm run build        # static export to ./out
npx serve out        # preview the exported site locally
npm run lint
```

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL: canonical links, sitemap, Open Graph, structured data |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional. HTTPS endpoint (CORS enabled) the contact form posts its JSON to, straight from the browser. Unset: the form opens WhatsApp with the message prefilled. |

## Deploy (GitHub Pages)

The site is a fully static export (`output: "export"`), hosted on GitHub Pages at https://muzallatsikdar.com.

- Every push to `main` runs `.github/workflows/deploy.yml`: `npm ci` → `npm run build` → publish `out/`.
- Repository Settings → Pages → Source must be **GitHub Actions**; custom domain `muzallatsikdar.com` with **Enforce HTTPS**.
- DNS: apex `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` `CNAME` → `abdullahnayem.github.io`.
- `public/index.html` sends `/` to `/en/` or `/ar/` (browser language); there is no server, middleware or API route.
- To use a form endpoint instead of WhatsApp, add the repository variable `NEXT_PUBLIC_CONTACT_ENDPOINT` (Settings → Secrets and variables → Actions → Variables) and re-run the workflow.

## Where things live

| What | Where |
|---|---|
| Phone / WhatsApp / company constants | `src/data/site.ts` |
| Services (5, bilingual copy) | `src/data/services.ts` |
| Portfolio projects (real photos only) | `src/data/projects.ts` |
| All images (real vs AI) | `src/data/media.ts` |
| Videos | `src/data/videos.ts` |
| Blog articles | `src/data/blog.ts` |
| Testimonials (section hidden while empty) | `src/data/testimonials.ts` |
| UI strings | `messages/en.json`, `messages/ar.json` |
| Contact form | `src/components/forms/ContactForm.tsx` |
| Asset pipeline | `scripts/optimize-assets.mjs` (`npm run assets`) |
| Asset inventory | `docs/ASSET_INVENTORY.md` |

### Add a project
1. Optimize the photo into `public/images/real/` (blur any licence plates).
2. Register it in `src/data/media.ts` as a `real` image.
3. Add an entry to `src/data/projects.ts`. Fill optional fields (`location`, `year`) only with verified facts.

AI-generated images must stay `kind: "ai"` and must not be added to `projects.ts`.
