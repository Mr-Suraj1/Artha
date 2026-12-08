"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AuthMode = "login" | "signup" | "forgot";

const copy: Record<AuthMode, { eyebrow: string; title: string; description: string }> = {
  login: {
    eyebrow: "Welcome back",
    title: "Welcome back.",
    description: "Your financial picture is waiting.",
  },
  signup: {
    eyebrow: "Begin with clarity",
    title: "Start understanding your money.",
    description: "A calmer way to see what your money is telling you.",
  },
  forgot: {
    eyebrow: "Account access",
    title: "Reset your password.",
    description: "We will help you get back to your financial picture.",
  },
};

export function AuthForm({ mode }: { mode: AuthMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const content = copy[mode];

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(event.currentTarget)), mode }),
      });
      if (!response.ok) {
        const result = await response.json();
        setError(result.error);
      } else if (mode === "forgot") {
        setSubmitted(true);
      } else {
        // Reload the app so authenticated routes and account storage use the new cookies.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/dashboard");
      }
    } catch {
      setError("Could not contact ARTHA. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="min-h-screen bg-canvas text-foreground">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[0.9fr_1.1fr]">
        <section className="landing relative hidden flex-col justify-between overflow-hidden p-10 lg:flex xl:p-16">
          <Link href="/" className="font-display text-xl font-bold tracking-tight">ARTHA</Link>
          <div className="max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Personal finance workspace</p>
            <p className="font-display mt-6 text-4xl font-bold leading-tight">Make sense of the story behind your numbers.</p>
          </div>
          <p className="text-xs text-muted-foreground">A clearer relationship with money.</p>
        </section>

        <section className="workspace-enter flex min-h-screen flex-col px-5 py-8 sm:px-8 lg:px-16">
          <div className="flex items-center justify-between lg:justify-end">
            <Link href="/" className="font-display text-xl font-bold tracking-tight lg:hidden">ARTHA</Link>
            {mode === "login" ? <p className="text-sm text-muted-foreground">New to ARTHA? <Link href="/signup" className="font-semibold text-primary hover:underline">Create an account</Link></p> : <p className="text-sm text-muted-foreground">{mode === "signup" ? "Already have an account?" : "Remembered your password?"} <Link href="/login" className="font-semibold text-primary hover:underline">{mode === "signup" ? "Log in" : "Back to login"}</Link></p>}
          </div>

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-success">{content.eyebrow}</p>
            <h1 className="font-display mt-5 text-4xl font-bold leading-tight sm:text-5xl">{content.title}</h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground">{content.description}</p>

            {submitted ? (
              <div className="mt-10 border border-success/30 bg-success/10 p-5">
                <CheckCircle2 className="h-5 w-5 text-success" />
                <p className="mt-4 font-semibold">Check the development server terminal.</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">If the account exists, ARTHA prints a reset link there. The link expires after 15 minutes.</p>
                <Link href="/login" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-success">Return to login <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                {mode === "signup" ? <Field label="Name" name="name" type="text" placeholder="Your name" /> : null}
                <Field label="Email" name="email" type="email" placeholder="you@example.com" />
                {mode !== "forgot" ? <Field label="Password" name="password" type="password" placeholder="Enter your password" autoComplete={mode === "signup" ? "new-password" : "current-password"} /> : null}
                {mode === "login" ? <div className="flex justify-end"><Link href="/forgot-password" className="text-xs font-medium text-muted-foreground hover:text-foreground">Forgot password?</Link></div> : null}
                {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
                <Button type="submit" size="lg" disabled={pending} className="w-full">{pending && <Spinner />}{mode === "login" ? "Log in" : mode === "signup" ? "Create account" : "Request reset link"} <ArrowRight className="h-4 w-4" /></Button>
                {mode === "signup" ? <p className="text-center text-xs leading-5 text-muted-foreground">By creating an account, you agree to use ARTHA as a personal planning tool.</p> : null}
              </form>
            )}
          </div>
          <p className="text-center text-xs text-muted-foreground lg:text-right">ARTHA · Financial clarity, with intention</p>
        </section>
      </div>
    </main>
  );
}

function Field({ label, name, type, placeholder, autoComplete = name }: { label: string; name: string; type: string; placeholder: string; autoComplete?: string }) {
  return <label className="block space-y-2"><span className="text-sm font-medium text-foreground">{label}</span><Input required name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} className="h-12 w-full bg-surface-elevated px-4" /></label>;
}
