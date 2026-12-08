"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CircleCheck, Database, KeyRound, LogOut, Moon, UserRound } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { Spinner } from "@/components/ui/spinner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";

export function SettingsForm({ account }: { account: { name: string; email: string } }) {
  const [name, setName] = useState(account.name);
  const [savedName, setSavedName] = useState(account.name);
  const [profileStatus, setProfileStatus] = useState<{ message: string; ok: boolean }>();
  const [saving, setSaving] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setProfileStatus(undefined);
    try {
      const response = await fetch("/api/auth", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "profile", name }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not save your profile.");
      setName(data.name);
      setSavedName(data.name);
      setProfileStatus({ message: "Display name updated.", ok: true });
    } catch (error) {
      setProfileStatus({ message: error instanceof Error ? error.message : "Could not save your profile.", ok: false });
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    setSigningOut(true);
    setLogoutError("");
    try {
      const response = await fetch("/api/auth", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "logout" }),
      });
      if (!response.ok) throw new Error();
      // Reload to discard authenticated routes from the in-memory client cache.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/login");
    } catch {
      setLogoutError("Could not sign out. Please try again.");
      setSigningOut(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-7 md:py-9">
        <PageHeader eyebrow="Account" title="Settings" description="Manage your profile, access, and this workspace." />
        <div className="mt-6 grid items-start gap-4 lg:grid-cols-[1.35fr_1fr]">
          <SectionCard>
            <div className="mb-6 flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent font-semibold text-primary">{Array.from(savedName)[0]?.toUpperCase()}</span>
              <div className="min-w-0"><h2 className="flex items-center gap-2 text-lg font-semibold"><UserRound className="size-4 text-primary" /> Profile</h2><p className="break-all text-sm text-muted-foreground">{account.email}</p></div>
            </div>
            <form onSubmit={saveProfile} className="space-y-4">
              <label className="grid gap-2 text-sm font-medium">Display name
                <Input className="h-10" autoComplete="name" value={name} onChange={(event) => { setName(event.target.value); setProfileStatus(undefined); }} required maxLength={100} />
              </label>
              {profileStatus && <Alert variant={profileStatus.ok ? "default" : "destructive"}>{profileStatus.ok && <CircleCheck className="text-success" />}<AlertDescription>{profileStatus.message}</AlertDescription></Alert>}
              <Button type="submit" disabled={saving || !name.trim() || name.trim() === savedName}>{saving && <Spinner />}Save profile</Button>
            </form>
          </SectionCard>
          <SectionCard>
            <h2 className="text-lg font-semibold">Workspace</h2>
            <div className="mt-4 flex items-center justify-between gap-3 border-b border-border pb-4 text-sm"><span className="flex items-center gap-2"><Moon className="size-4 text-primary" />Appearance</span><Badge variant="secondary">Dark</Badge></div>
            <div className="mt-4 flex items-start gap-2"><Database className="mt-0.5 size-4 shrink-0 text-primary" /><div><h3 className="text-sm font-medium">Browser storage</h3><p className="mt-1 text-sm leading-5 text-muted-foreground">Transactions, budgets, goals, and assistant conversations are saved in this browser for your account.</p></div></div>
          </SectionCard>
          <SectionCard className="lg:col-span-2">
            <h2 className="text-lg font-semibold">Security and access</h2>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div><h3 className="flex items-center gap-2 text-sm font-medium"><KeyRound className="size-4 text-primary" /> Password</h3><p className="mt-1 text-sm text-muted-foreground">Request a one-time reset link in local development.</p></div>
              <Link className={buttonVariants({ variant: "outline" })} href="/forgot-password">Reset password</Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div><h3 className="flex items-center gap-2 text-sm font-medium"><LogOut className="size-4 text-primary" /> Current session</h3><p className="mt-1 text-sm text-muted-foreground">End your session on this browser.</p></div>
              <Button variant="outline" type="button" onClick={signOut} disabled={signingOut}>{signingOut && <Spinner />}Sign out</Button>
            </div>
            {logoutError && <Alert className="mt-3" variant="destructive"><AlertDescription>{logoutError}</AlertDescription></Alert>}
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
