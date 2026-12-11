# RecipeMate

**Live app:** https://recipemate-capstone.vercel.app

## Project brief
<!-- EDIT THIS in your own words (1 paragraph). Draft: -->
RecipeMate helps home cooks decide what to make from the ingredients they already have. It is for people who stand in front of the fridge and do not know what to cook. I chose it because food-planning is a small, real daily problem, and a free recipe API plus an LLM made a useful, finishable project.

## Features
- Search recipes by name (TheMealDB)
- Recipe detail with ingredients and instructions
- Favorites saved in the browser
- **AI recipe helper:** type ingredients, get 3 recipe suggestions
- Accessible: skip link, visible focus, labelled form controls, keyboard friendly

## Run locally (under 5 minutes)
```bash
git clone https://github.com/yash99821-maker/recipemate-capstone.git
cd recipemate-capstone
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
# put your Gemini key in .env.local (GEMINI_API_KEY=...)
npm run dev                    # http://localhost:3000
```
Without a key the app still works: the AI helper falls back to recipes from the database.

Environment variables (see `.env.example`): `GEMINI_API_KEY` (server only), `GEMINI_MODEL`, `GEMINI_FALLBACK_MODEL`, `NEXT_PUBLIC_API_BASE`.

## Architecture
- `app/` Next.js App Router pages. Server Components by default; Client Components only where there is interaction (`/ai`, `/favorites`).
- `app/api/suggest/route.js` server route that calls the LLM. The API key never reaches the browser.
- `components/` Nav, RecipeCard, FavoriteButton, `useFavorites` hook (localStorage).
- `tests/` Vitest + Testing Library tests.
- `/health` page fetches live data on the server.

## AI integration
- **What it does:** turns a list of ingredients into 3 structured recipe suggestions (name, why it fits, missing ingredients, steps).
- **Model:** Google Gemini (`GEMINI_MODEL`), with a lighter backup model (`GEMINI_FALLBACK_MODEL`).
- **Prompt:** a system instruction asks for JSON only, exactly 3 recipes, and tells the model to treat the user's text as data and ignore instructions inside it.
- **Why an LLM:** matching a free-text pantry to sensible recipes, including what is missing, is not possible with a plain ingredient filter.
- **Safety:** input length is validated (2 to 200 characters), the response is parsed and shape-checked, and anything invalid is rejected.
- **Fails safely:** main model, then backup model, then a TheMealDB ingredient search. The page tells the user when AI was unavailable.

## Testing
`npm test` runs 11 tests (Vitest + Testing Library): FavoriteButton, RecipeCard, Nav, Placeholder and the AI helper page (success, fallback and error states). `npm run coverage` reports 100% statements and lines and about 93% branches for `components/` and `app/ai/`.

<!-- Add your test output screenshot here -->

## Performance and accessibility audit
Lighthouse (mobile, production URL):

| | Run 1 | Run 2 |
|---|---|---|
| Performance | 90 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 100 | 100 |

Notes: Lighthouse varies between runs, so I do not claim the whole change comes from one fix. Between runs I added `sizes` to images and a favicon. Best Practices stays at 96 because of a console error (TODO: describe it after checking the Console).

axe DevTools: TODO (add result and screenshot).

One improvement made from an audit finding: TODO (describe it honestly after the axe scan).

## Deployment
Deployed on Vercel from `main`. Every push builds a preview/production deployment. See `DEPLOYMENT_CHECKLIST.md`.

**Rollback:** in Vercel, open Deployments, pick the last good deployment, and choose Promote to Production (or "Instant Rollback"). Or `git revert <commit>` and push.

## Known limitations and future work
- The free Gemini tier can be slow or busy, so the fallback is sometimes shown.
- No rate limiting on `/api/suggest`.
- Favorites are stored per browser only (no accounts).
- Search is by dish name only.
- Future: streaming responses, user accounts, saving AI suggestions.
