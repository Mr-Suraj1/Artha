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

## Hosted mode with Clerk and MongoDB Atlas

1. Create a Clerk application and use its **Development** instance for local testing. Enable email sign-in and the password strategy if you want email/password accounts. In **API Keys**, copy the **Publishable key** and **Secret key**.
2. Create an **M0 Free** cluster in MongoDB Atlas. Under **Database Access**, create a database user with the **readWrite** role on the database named **artha**. Under **Network Access**, allow your public IP address for local testing.
3. In Atlas, open the cluster’s **Connect → Drivers** screen. Copy the Node.js connection string, replace the password placeholder with the URL-encoded database password, and put it in `apps/web/.env.local`. Use `apps/web/.env.example` as a template and fill in the Clerk keys in the same file:

```dotenv
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
MONGODB_URI=mongodb+srv://USERNAME:ENCODED_PASSWORD@CLUSTER_HOST/?retryWrites=true&w=majority
MONGODB_DB=artha
```

4. Restart the dev server and visit [Sign up](http://127.0.0.1:3000/signup). Create the Clerk account, then add a transaction and a budget. Reload the app to verify that both persist. In Atlas Data Explorer, the `artha.workspace_collections` collection appears after the first successful write.

With the three required variables unset, the existing SQLite and browser-storage demo still works. Setting all three activates hosted authentication and storage. Clerk accounts are separate from the existing SQLite accounts, and current browser records stay in the local demo. Hosted sign-in includes Clerk’s password recovery, and hosted Settings uses Clerk’s account controls.

For public deployment, configure a Clerk **Production** instance and set the three required variables in the hosting provider’s secret settings before building. Allow your host’s egress address or range in Atlas. Keep the Clerk secret key and database URI server-side.

- [Clerk Next.js setup](https://clerk.com/docs/nextjs/getting-started/quickstart)
- [Create an Atlas Free cluster](https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/)
- [Connect to Atlas with the Node.js driver](https://www.mongodb.com/docs/drivers/node/current/connect/connection-targets/)
