import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

type Statement = {
  get(...values: (string | number)[]): unknown;
  run(...values: (string | number)[]): { changes: number | bigint };
};
type Database = { exec(sql: string): void; prepare(sql: string): Statement };
type Account = { id: string; email: string; name: string; password: string };

let database: Database | undefined;
export const sessionCookie = "artha_session";
export const sessionSeconds = 60 * 60 * 24 * 7;

export function db() {
  if (!database) {
    const sqlite = process.getBuiltinModule("node:sqlite") as { DatabaseSync: new (path: string) => Database } | undefined;
    if (!sqlite) throw new Error("ARTHA requires Node.js SQLite support. Start it with npm run dev.");
    const directory = join(process.cwd(), ".artha");
    mkdirSync(directory, { recursive: true });
    database = new sqlite.DatabaseSync(join(directory, "artha.sqlite"));
    database.exec(`
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS accounts (
        id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, password TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS sessions (
        token TEXT PRIMARY KEY, account TEXT NOT NULL, expires INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS resets (
        token TEXT PRIMARY KEY, account TEXT UNIQUE NOT NULL, expires INTEGER NOT NULL
      );
    `);
  }
  return database;
}

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function findAccount(email: string) {
  return db().prepare("SELECT * FROM accounts WHERE email = ?").get(email) as Account | undefined;
}

export function createAccount(name: string, email: string, password: string) {
  const id = randomBytes(16).toString("hex");
  const result = db().prepare("INSERT OR IGNORE INTO accounts VALUES (?, ?, ?, ?)").run(id, email, name, hashPassword(password));
  return result.changes ? id : null;
}

export function verifyPassword(account: Account | undefined, password: string) {
  const expected = account?.password;
  const calculated = hashPassword(password, expected?.split(":")[0]);
  return Boolean(expected && timingSafeEqual(Buffer.from(expected), Buffer.from(calculated)));
}

export function createSession(account: string) {
  const token = randomBytes(32).toString("hex");
  db().prepare("INSERT INTO sessions VALUES (?, ?, ?)").run(hashToken(token), account, Date.now() + sessionSeconds * 1000);
  return token;
}

export function readSession(token: string | undefined) {
  if (!token) return undefined;
  return db().prepare(`
    SELECT accounts.id, accounts.name, accounts.email
    FROM sessions JOIN accounts ON accounts.id = sessions.account
    WHERE sessions.token = ? AND sessions.expires > ?
  `).get(hashToken(token), Date.now()) as Pick<Account, "id" | "name" | "email"> | undefined;
}

export function issueReset(account: string) {
  const token = randomBytes(32).toString("hex");
  db().prepare("INSERT OR REPLACE INTO resets VALUES (?, ?, ?)").run(hashToken(token), account, Date.now() + 15 * 60 * 1000);
  return token;
}

export function resetPassword(token: string, password: string) {
  const connection = db();
  connection.exec("BEGIN IMMEDIATE");
  try {
    const reset = connection.prepare("SELECT account FROM resets WHERE token = ? AND expires > ?")
      .get(hashToken(token), Date.now()) as { account: string } | undefined;
    if (reset) {
      connection.prepare("UPDATE accounts SET password = ? WHERE id = ?").run(hashPassword(password), reset.account);
      connection.prepare("DELETE FROM resets WHERE account = ?").run(reset.account);
      connection.prepare("DELETE FROM sessions WHERE account = ?").run(reset.account);
    }
    connection.exec("COMMIT");
    return Boolean(reset);
  } catch (error) {
    connection.exec("ROLLBACK");
    throw error;
  }
}
