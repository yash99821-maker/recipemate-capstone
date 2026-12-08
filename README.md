# RecipeMate (Capstone skeleton)

Next.js App Router + Tailwind skeleton for the RecipeMate capstone. See `SPEC.md`.

Live preview: ADD_YOUR_VERCEL_URL_HERE

## Run locally
```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

## Structure
- `app/` routes: `/`, `/search`, `/recipes/[id]`, `/favorites`, `/about`, `/health`
- `components/` Nav and Placeholder
- Server Components by default. No Client Components yet because nothing is interactive.
- `tailwind.config.js` holds design tokens (brand, accent, ink, surface)
- `.env.example` shows the env var structure. No secrets in the repo.
- `/health` fetches live data from TheMealDB on the server.
