import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSession, sessionCookie } from "@/lib/accounts";
import { SettingsForm } from "./settings-form";

export default async function SettingsPage() {
  const account = readSession((await cookies()).get(sessionCookie)?.value);
  if (!account) redirect("/login");
  return <SettingsForm account={{ name: account.name, email: account.email }} />;
}
