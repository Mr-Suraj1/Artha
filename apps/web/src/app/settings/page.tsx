import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSession, sessionCookie } from "@/lib/accounts";
import { SettingsForm } from "./settings-form";
import { UserProfile, UserButton } from "@clerk/nextjs";
import { AppShell } from "@/components/layout/AppShell";
import { hostedWorkspace } from "@/lib/hosting";

export default async function SettingsPage() {
  if (hostedWorkspace()) {
    return (
      <AppShell>
        <div className="mx-auto max-w-5xl p-5 md:p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div><h1 className="text-3xl font-semibold">Settings</h1><p className="text-sm text-muted-foreground">Manage your Clerk profile and account security.</p></div>
            <UserButton />
          </div>
          <UserProfile routing="hash" />
        </div>
      </AppShell>
    );
  }
  const account = readSession((await cookies()).get(sessionCookie)?.value);
  if (!account) redirect("/login");
  return <SettingsForm account={{ name: account.name, email: account.email }} />;
}
