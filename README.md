# ARTHA

ARTHA is a personal finance workspace for tracking income and expenses, setting monthly budgets, and planning savings goals.

## What you can do

- Record, categorize, search, and edit income and expense transactions.
- Set monthly budget limits by category and see how much of each limit you have used.
- Set savings targets and record contributions.
- Compare monthly cash flow, spending by category, and your largest expenses.
- Ask the built-in Finance Assistant about your records and review budget changes before applying them.

## Run locally

Install Node.js 22.9 or later. From the repository root, run:

```powershell
cd apps/web
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [ARTHA](http://127.0.0.1:3000) and choose **Get started** to create a local account. The local demo keeps accounts in SQLite and stores finance records and chat history in your browser for that account.

The web app lives in [`apps/web`](apps/web). It uses Next.js App Router, React, TypeScript, Tailwind CSS, and shadcn/ui. See the [web app README](apps/web/README.md) for password recovery and configuration details.

## Development checks

Run these commands from `apps/web`:

```powershell
npm run lint
npm run build
```
