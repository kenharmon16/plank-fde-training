---
name: pre-deploy
description: Checks that the code is ready to deploy. Runs the TypeScript type check, unit tests, lint, formatting check and production build, searches the code for console.log statements, checks that the required environment variables are set, and returns a pass or fail summary with suggested fixes.
---

Only report. Don't change any code, including removing a `console.log`, until the user agrees.

Run every check below, even if an earlier one fails, so the user sees all the problems at once. Use the Node version in `.nvmrc`.

Before the checks, run `git status -sb`. The checks run on the local files, but Vercel deploys only what was pushed. If there are uncommitted, untracked or unpushed changes, or the branch was never pushed, list them in a clear warning beside the overall result.

1. Run the TypeScript type check: `pnpm typecheck`
2. Run the unit tests with coverage: `pnpm test:coverage`
3. Run the linter: `pnpm lint`
4. Check the formatting: `pnpm format:check`
5. Run the production build: `pnpm build`. Run it after the type check, not at the same time, because both write to `.next`.
6. Search the code for `console.log`, including files that aren't committed yet.
7. Check the environment variables:
   - List the names the code reads from `process.env`.
   - Each one must be listed in `.env.example` or provided by the hosting platform. Vercel provides the names that start with `VERCEL_`.
   - Variables from `.env.example` must be set in `.env.local`. Ones the platform provides may be missing locally.
   - If the app is already deployed, check that the live site shows the values it should. If you can't confirm that a variable is set there, say so instead of passing it.
   - Report names only. Never print a value from an environment file.
   - Don't open `.env.local` directly, because its values would stay in the transcript. List only the names that have a value with this command:

     ```bash
     node -p 'Object.entries(util.parseEnv(fs.readFileSync(".env.local", "utf8"))).filter(([, v]) => v).map(([k]) => k).join("\n")'
     ```

Finish with a summary:

- Start with an overall PASS, FAIL or INCOMPLETE. Any failed check makes it a FAIL. If nothing failed but a check is "Not checked", it is INCOMPLETE. Use PASS only when every check passed.
- Show a table with the result of each check. Mark a check that couldn't run as "Not checked", not as a pass.
- For each failure, give the file and line or the error, and suggest a fix.
- If anything failed, ask the user whether to make the suggested fixes.
