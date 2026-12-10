"use client";

import { useState, type FormEvent } from "react";
import { Spinner } from "@/components/ui/spinner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function ResetPasswordPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const password = new FormData(event.currentTarget).get("password");
    const token = new URLSearchParams(window.location.search).get("token");
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "reset", token, password }),
      });
      if (response.ok) window.location.replace("/login");
      else setError((await response.json()).error);
    } catch {
      setError("Could not contact ARTHA. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-6 py-20">
      <h1 className="font-display text-3xl font-bold">Choose a new password</h1>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <label className="block space-y-2">
          <span>New password</span>
          <input className="block w-full" type="password" name="password" autoComplete="new-password" required minLength={12} maxLength={128} />
        </label>
        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        <Button disabled={pending} type="submit">{pending && <Spinner />}Reset password</Button>
      </form>
    </main>
  );
}
