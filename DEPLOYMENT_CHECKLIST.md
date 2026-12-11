# Deployment checklist

Tick each box only after you really checked it. Write the date and your name at the bottom.

- [ ] `npm test` passes locally (11 tests)
- [ ] `npm run build` succeeds locally with no errors
- [ ] No secrets in the repo (`.env.local` is in `.gitignore`; check `git log` and GitHub for keys)
- [ ] `GEMINI_API_KEY` and `GEMINI_MODEL` are set in Vercel (Production)
- [ ] Latest Vercel deployment is Ready and the live URL opens
- [ ] AI helper returns 3 suggestions on the live site
- [ ] Fallback tested: with AI unavailable, matching recipes are shown with a message
- [ ] Search, recipe detail, favorites and /health work on the live site
- [ ] Lighthouse (mobile) run on the production URL, scores saved
- [ ] axe scan run, issues reviewed
- [ ] Keyboard-only walkthrough done (skip link, nav, search, AI form, favorites)
- [ ] Rollback plan understood (see README: promote the previous deployment)

## Failure behaviour
- AI slow or down: backup model, then database fallback, with a visible message
- Bad AI output: rejected by validation, fallback is used
- Recipe API down: error message is shown (role="alert")

Signed off by: ____________  Date: ____________
