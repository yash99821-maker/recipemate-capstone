# Deployment checklist

## Before deploying
- [x] `npm test` passes locally (11 tests)
- [x] `npm run build` succeeds locally with no errors
- [x] No secrets in the repo (`.env.local` is in `.gitignore` and is not on GitHub)

## Deployment
- [x] `GEMINI_API_KEY` is set in Vercel (Production)
- [x] `GEMINI_MODEL` is optional. It is not set in Vercel, so the code uses its default model (`gemini-flash-latest`)
- [x] Latest Vercel deployment is Ready and the live URL opens

## Checks on the live site
- [x] AI helper returns 3 suggestions
- [x] Search, recipe detail, favorites and /health work
- [x] Keyboard-only walkthrough done (skip link, nav, search, AI form, favorites)
- [x] Lighthouse (mobile) run on the production URL: Performance 90 to 100, Accessibility 100, Best Practices 96 to 100, SEO 100
- [x] axe DevTools scan run: 0 issues

## Rollback
- [x] Rollback plan documented (not performed): in Vercel, Deployments, open the last good deployment and choose Promote to Production, or `git revert` and push

## How the app fails safely
- [x] AI slow or down: backup model, then a database fallback with a visible message. Seen working when Gemini returned a 503 error
- [x] Bad AI output: rejected by validation, fallback is used
- [x] Recipe API down: an error message is shown (role="alert")

Signed off by: Yash Patil
Date: 12 Dec 2026
