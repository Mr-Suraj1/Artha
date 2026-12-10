import { SignUp } from "@clerk/nextjs";
import { AuthForm } from "@/components/auth/AuthForm";
import { hostedWorkspace } from "@/lib/hosting";

export default function SignupPage() {
  if (!hostedWorkspace()) return <AuthForm mode="signup" />;
  return <main className="landing grid min-h-svh place-items-center px-4 py-8"><SignUp path="/signup" routing="path" signInUrl="/login" /></main>;
}
