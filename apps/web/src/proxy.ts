import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextRequest, NextResponse, type NextFetchEvent } from "next/server";
import { readSession, sessionCookie } from "@/lib/accounts";
import { hostedWorkspace } from "@/lib/hosting";

const workspacePage = createRouteMatcher([
  "/dashboard(.*)", "/transactions(.*)", "/analytics(.*)", "/budgets(.*)",
  "/savings-goals(.*)", "/ai-assistant(.*)", "/settings(.*)",
]);

const clerkProxy = clerkMiddleware(async (auth, request) => {
  if (workspacePage(request)) await auth.protect();
}, { signInUrl: "/login", signUpUrl: "/signup" });

export function proxy(request: NextRequest, event: NextFetchEvent) {
  if (hostedWorkspace()) return clerkProxy(request, event);
  if (workspacePage(request) && !readSession(request.cookies.get(sessionCookie)?.value)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)", "/api/(.*)"],
};
