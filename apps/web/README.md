# ARTHA

ARTHA is a local personal finance app for tracking transactions, category budgets, and savings goals.

## Run locally

Use Node.js 22.9 or later. From this directory, run:

```powershell
npm.cmd ci
npm.cmd run dev -- --hostname 127.0.0.1
```

Open [ARTHA](http://127.0.0.1:3000/signup) and create a local account. Accounts and sessions live in the ignored `.artha/artha.sqlite` database. Transactions, budgets, and goals persist in your browser for the signed-in account. Keep using the same browser and localhost address to access those records.

To reset a password in development, submit the account email on the forgot-password page. Open the one-time link printed in the development server terminal within 15 minutes. The built-in Finance Assistant summarizes recorded data using local rules.

Run `npm.cmd run lint` for linting and `npm.cmd run build` to validate the production build.
