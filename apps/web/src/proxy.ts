import { NextRequest, NextResponse } from "next/server";
import { readSession, sessionCookie } from "@/lib/accounts";

export function proxy(request: NextRequest) {
  const account = readSession(request.cookies.get(sessionCookie)?.value);
  if (!account) return NextResponse.redirect(new URL("/login", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/transactions", "/analytics", "/budgets", "/savings-goals", "/ai-assistant", "/settings"],
};
