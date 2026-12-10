import { SignIn } from "@clerk/nextjs";
import { AuthForm } from "@/components/auth/AuthForm";
import { hostedWorkspace } from "@/lib/hosting";

export default function LoginPage() {
  if (!hostedWorkspace()) return <AuthForm mode="login" />;
  return <main className="landing grid min-h-svh place-items-center px-4 py-8"><SignIn path="/login" routing="path" signUpUrl="/signup" /></main>;
}
