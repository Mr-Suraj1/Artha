import { redirect } from "next/navigation";
import { hostedWorkspace } from "@/lib/hosting";
import LocalResetForm from "./local-reset-form";

export default function ResetPasswordPage() {
  if (hostedWorkspace()) redirect("/login");
  return <LocalResetForm />;
}
