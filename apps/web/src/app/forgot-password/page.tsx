import { AuthForm } from "@/components/auth/AuthForm";
import { hostedWorkspace } from "@/lib/hosting";
import { redirect } from "next/navigation";

export default function ForgotPasswordPage() {
  if (hostedWorkspace()) redirect("/login");
  return <AuthForm mode="forgot" />;
}
