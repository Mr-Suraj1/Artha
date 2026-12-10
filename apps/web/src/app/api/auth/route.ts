import { NextRequest, NextResponse } from "next/server";
import { hostedWorkspace } from "@/lib/hosting";
import { createAccount, createSession, db, findAccount, hashToken, issueReset, readSession, resetPassword, sessionCookie, sessionSeconds, verifyPassword } from "@/lib/accounts";

function error(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: NextRequest) {
  if (hostedWorkspace()) return error("Sign in with Clerk to use the hosted workspace.", 404);
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!host || origin !== `${request.nextUrl.protocol}//${host}`) return error("Invalid request origin.", 403);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return error("Invalid request.");
  const currentToken = request.cookies.get(sessionCookie)?.value;
  if (body.mode === "profile") {
    const account = readSession(currentToken);
    if (!account) return error("Sign in again to edit your profile.", 401);
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 100) return error("Enter a name between 1 and 100 characters.");
    db().prepare("UPDATE accounts SET name = ? WHERE id = ?").run(name, account.id);
    return NextResponse.json({ name });
  }
  if (body.mode === "logout") {
    if (currentToken) db().prepare("DELETE FROM sessions WHERE token = ?").run(hashToken(currentToken));
    const response = NextResponse.json({ ok: true });
    response.cookies.delete(sessionCookie);
    response.cookies.delete("artha_workspace");
    return response;
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (body.mode === "reset") {
    if (password.length < 12 || password.length > 128) return error("Use 12 to 128 characters.");
    if (typeof body.token !== "string" || !/^[a-f0-9]{64}$/.test(body.token) || !resetPassword(body.token, password)) {
      return error("This reset link is invalid or expired.");
    }
    return NextResponse.json({ ok: true });
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return error("Enter a valid email address.");
  const account = findAccount(email);
  if (body.mode === "forgot") {
    if (process.env.NODE_ENV !== "development" || !/^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(host)) {
      return error("Password reset is available in local development.", 503);
    }
    if (account) console.info(`ARTHA local password reset: ${origin}/reset-password?token=${issueReset(account.id)}`);
    return NextResponse.json({ ok: true });
  }

  let accountId: string | null = null;
  if (body.mode === "signup") {
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 100 || password.length < 12 || password.length > 128) {
      return error("Enter a name and use a password of 12 to 128 characters.");
    }
    accountId = createAccount(name, email, password);
    if (!accountId) return error("An account already exists for that email.", 409);
  } else if (body.mode === "login") {
    if (password.length > 128 || !verifyPassword(account, password) || !account) return error("Email or password is incorrect.", 401);
    accountId = account.id;
  } else {
    return error("Unknown account action.");
  }

  if (currentToken) db().prepare("DELETE FROM sessions WHERE token = ?").run(hashToken(currentToken));
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie, createSession(accountId), {
    httpOnly: true,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    path: "/",
    maxAge: sessionSeconds,
  });
  response.cookies.set("artha_workspace", accountId, {
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    path: "/",
    maxAge: sessionSeconds,
  });
  return response;
}
