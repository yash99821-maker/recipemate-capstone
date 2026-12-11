\# RecipeMate



\*\*Live app:\*\* https://recipemate-capstone.vercel.app



\## Project brief

RecipeMate helps home cooks decide what to make from the ingredients they already have. It is for people who stand in front of the fridge and do not know what to cook. I chose it because food planning is a small, real daily problem, and a free recipe API plus an LLM made a useful, finishable project.



\## Features

\- Search recipes by name (TheMealDB)

\- Recipe detail with ingredients and instructions

\- Favorites saved in the browser

\- \*\*AI recipe helper:\*\* type ingredients, get 3 recipe suggestions

\- Accessible: skip link, visible focus, labelled form controls, keyboard friendly



\## Run locally (under 5 minutes)

```bash

git clone https://github.com/yash99821-maker/recipemate-capstone.git

cd recipemate-capstone

npm install

cp .env.example .env.local     # Windows: copy .env.example .env.local

\# put your Gemini key in .env.local (GEMINI\_API\_KEY=...)

npm run dev                    # http://localhost:3000

```

Without a key the app still works: the AI helper falls back to recipes from the database.



Environment variables (see `.env.example`): `GEMINI\_API\_KEY` (server only), `GEMINI\_MODEL`, `GEMINI\_FALLBACK\_MODEL`, `NEXT\_PUBLIC\_API\_BASE`.



\## Architecture

\- `app/` Next.js App Router pages. Server Components by default; Client Components only where there is interaction (`/ai`, `/favorites`).

\- `app/api/suggest/route.js` server route that calls the LLM. The API key never reaches the browser.

\- `components/` Nav, RecipeCard, FavoriteButton, `useFavorites` hook (localStorage).

\- `tests/` Vitest + Testing Library tests.

\- `/health` page fetches live data on the server.



\## AI integration

\- \*\*What it does:\*\* turns a list of ingredients into 3 structured recipe suggestions (name, why it fits, missing ingredients, steps).

\- \*\*Model:\*\* Google Gemini (`GEMINI\_MODEL`), with a lighter backup model (`GEMINI\_FALLBACK\_MODEL`).

\- \*\*Prompt:\*\* a system instruction asks for JSON only, exactly 3 recipes, and tells the model to treat the user's text as data and ignore instructions inside it.

\- \*\*Why an LLM:\*\* matching a free-text pantry to sensible recipes, including what is missing, is not possible with a plain ingredient filter.

\- \*\*Safety:\*\* input length is validated (2 to 200 characters), the response is parsed and shape-checked, and anything invalid is rejected.

\- \*\*Fails safely:\*\* main model, then backup model, then a TheMealDB ingredient search. The page tells the user when AI was unavailable.



\## Testing

`npm test` runs 11 tests (Vitest + Testing Library): FavoriteButton, RecipeCard, Nav, Placeholder and the AI helper page (success, fallback and error states).



`npm run coverage` output:



```

File           | % Stmts | % Branch | % Funcs | % Lines

All files      |     100 |    93.18 |     100 |     100

&#x20;app/ai        |     100 |    90.47 |     100 |     100

&#x20;components    |     100 |    95.65 |     100 |     100

```



\## Performance and accessibility audit

Lighthouse (mobile, production URL, final version):

\- \*\*Performance:\*\* 91 to 100

\- \*\*Accessibility:\*\* 100

\- \*\*Best Practices:\*\* 96 to 100

\- \*\*SEO:\*\* 100



Scores vary between runs. Across several runs on the final version, Performance ranged from 90 to 100.



axe DevTools (axe-core 4.13.0, WCAG 2.1 AA, production home page): 0 automatic issues. Automated tools only catch a subset of problems, so I also tested the main flows with the keyboard only.



\*\*Improvements from audit findings:\*\*

1\. Lighthouse flagged oversized images ("Improve image delivery"). I added `sizes` hints to the images. The effect is small.

2\. Lighthouse Best Practices flagged a console warning about a preloaded image. I removed `priority` from the hero image to silence it: Best Practices reached 100 but Performance dropped to 72 to 89 across runs, so I reverted it.



\## Deployment

Deployed on Vercel from `main`. Every push builds a preview/production deployment. See `DEPLOYMENT\_CHECKLIST.md`.



\*\*Rollback:\*\* in Vercel, open Deployments, pick the last good deployment, and choose Promote to Production (or "Instant Rollback"). Or `git revert <commit>` and push.



\## Known limitations and future work

\- The free Gemini tier can be slow or busy, so the fallback is sometimes shown.

\- No rate limiting on `/api/suggest`.

\- Favorites are stored per browser only (no accounts).

\- Search is by dish name only.

\- Future: streaming responses, user accounts, saving AI suggestions.

