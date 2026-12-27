# WorkBot

WorkBot is an AI assistant and workflow engine for a company's operations, finance and support teams. It also serves that company's own customers. This repo is built from the first day of the course and added to every day.

## What it does

- **Channels:** employees use a web app, Slack and voice. Customers use WhatsApp, SMS and iMessage. A conversation can start on one channel and continue on another.
- **Answers** come from the company's knowledge base and policies, and cite their sources.
- **Work intake** is from email, documents and tickets. WorkBot applies the company's fixed rules to it.
- **Approvals:** it asks a person to approve what matters.
- **Actions** happen in the systems the company already runs: the CRM (customer records), ticketing, and the ERP (finance and operations).
- **Admin console:** each customer sets WorkBot up without code.
- **Handoff:** it passes to a person when it should.

## Where it is going

These are planned. Check the code before assuming any of them exist.

- Chat assistant that answers employees from policies and documents, and shows where each answer came from
- Support phone line that listens, speaks back and opens a ticket from the call
- Invoice reading from a PDF or photo, with extracted fields routed for approval
- Ticket agent that searches past tickets and the knowledge base, checks the CRM and drafts the reply
- Approval workflows that wait for a person, survive a restart and notify when done
- One conversation that starts on the web and continues on WhatsApp or Slack
- Admin console where a customer sets its own rules, so the next customer needs configuration alone
- Dashboards and forms the model composes from a description
- Scripted deployment into a fresh cloud account, with a runbook someone else can follow
- Analytics assistant that answers business questions and shows the SQL it ran

## Product principles

- Cite the source of every knowledge base answer. If there is no source, say so or hand off to a person. Do not guess.
- Require a person's approval for actions that matter, and enforce it in code, not only in a prompt.
- Keep each customer's data apart. Check roles and permissions on the server.
- Put customer differences in configuration, never in customer-specific code.
- Workflows must survive a restart.
- Treat personal data as regulated: collect the minimum and keep it out of logs.

## Code structure

All application code lives under `src/`, with routes in `src/app/`.

    src/
      app/
        invoices/
          page.tsx
          _components/      components used only by this page
          _lib/             utilities used only by this page
      components/           components shared by several pages
        ui/                 shadcn components
      lib/                  utilities shared by several pages or components

- Put a page's components beside it in `_components/`.
- Put a page's utilities beside it in `_lib/`.
- Move a component or utility to `src/components/` or `src/lib/` only once a second page needs it.
- Use Server Components by default. Add `"use client"` only for state, effects, event handlers or browser APIs, and keep it on the smallest component that needs it.

## Page metadata

- Every page exports `metadata`, or `generateMetadata` when it depends on data. Never write `<title>` or `<meta>` tags by hand.
- Give each page its own title and a one-sentence description of what is on it.
- Write only the page's name as the title, such as `title: "Invoices"`. The root layout adds `| WorkBot`. Files directly in `src/app/` don't get the suffix, so they use `title: { absolute: "..." }`.
- Decide whether each page belongs in search:
  - Public pages set their own path in `alternates.canonical`. Never set a canonical in a layout, because every page under it inherits it.
  - Internal, admin and customer-specific pages set `robots: { index: false }`. Don't also block them in `robots.txt`, or crawlers never see the tag.
- `noindex` and `robots.txt` don't protect a page. Check permissions on the server.
- Never put personal or customer data in metadata. It appears in link previews and search results.
- Don't set `openGraph` on a page unless it needs different values. It replaces all the layout's `openGraph` fields.
- Build absolute URLs from `getSiteUrl()` in `src/lib/config.ts`. Never hardcode the domain.
- Use one `<h1>` per page that matches what the title promises.
- Test each page's title, and its canonical or `noindex` setting.

## Testing

- Every push keeps unit test coverage at 80% or higher for all added code. This is checked per file for lines, branches, functions and statements.
- Put tests beside the code: `total.ts` and `total.test.ts`.
- Test behavior, including failures and refusals. Do not lower the threshold or exclude files to make the check pass.
- Vitest does not support rendering `async` Server Components. Keep them thin and put their logic in `_lib/`, where it can be tested.

## Secrets and configuration

- Never commit secrets or sensitive config such as database URLs, API keys or tokens. This includes tests, fixtures and docs.
- Read them from environment variables: `.env.local` in local development, and values injected by the cloud environment when deployed.
- List each variable in `.env.example` with a placeholder, never a real value.
- Never prefix a secret with `NEXT_PUBLIC_`. Those values are sent to the browser.

## Commands

Use Node 24 (`nvm use`) and pnpm.

- `pnpm dev`: start the app
- `pnpm test`: run unit tests in watch mode
- `pnpm test:coverage`: run tests once and enforce 80% coverage
- `pnpm format`: fix formatting. Run it after adding shadcn components.
- `pnpm check`: lint, formatting, types, tests and build. Run it before every push. CI runs the same command.

Keep commits small, with messages that say what changed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
