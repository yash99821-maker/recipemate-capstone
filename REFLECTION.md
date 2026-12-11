# Reflection

I used an AI assistant (Claude) as my main coding helper, which the internship allows. It generated most of the code. My part was running and testing everything, reading the error messages and sorting out the setup problems, running the audits, deciding when to revert a change that made things worse, and deploying the app. This was my first project like this from start to finish, and my first time using Lighthouse.

## What was hardest? Why?
The hardest part was not one feature. It was keeping the project in a working state while I built it in stages. I got files in zip folders, copied them into my project, and pushed. Twice I ran git commands in the wrong folder (once in my user folder and once on my Desktop), so git tried to commit things that were not part of the project. I only noticed because the commit output listed files like shortcuts and zips.

The second hard thing was the AI helper. My first requests to Gemini timed out after 15 seconds, then it returned 503 errors, and on Vercel the whole function was killed at 30 seconds before my fallback could run. I fixed it by adding shorter timeouts, a lighter backup model, and a last fallback to TheMealDB. A third problem was a Vercel build that failed even though everything worked on my laptop. The test package jest-dom wanted a newer vitest than the one I had installed. Pinning jest-dom to version 6 fixed it.

## What would I do differently next time?
- Look at the folder in the terminal prompt and run `git status` before every git command.
- Run `npm run build` and `npm test` before every push, because a clean laptop does not mean a clean Vercel build.
- Work in one repository with one commit per feature from the start.
- Run Lighthouse earlier, and always on the exact production URL. I first audited a Vercel preview URL and got SEO 63. On the production URL it was 100, because preview URLs tell search engines not to index them.

## One thing that surprised me
Lighthouse scores change from run to run, and a "small fix" can make things worse. Chrome logged a console warning about a preloaded image, so I removed `priority` from the hero image. Best Practices went to 100, but Performance dropped to between 72 and 89 over four runs, when it had been 90 to 100 before. I put `priority` back and accepted the warning, because a slower page is a worse trade than one warning. I also learned that an AI feature needs a plan for the days when the AI is slow or down. The fallback is what made the app still useful when Gemini was busy.
