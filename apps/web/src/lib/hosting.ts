import "server-only";

export function hostedWorkspace() {
  const configured = [process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY, process.env.CLERK_SECRET_KEY, process.env.MONGODB_URI];
  if (!configured.some(Boolean)) return false;
  if (!configured.every(Boolean)) {
    throw new Error("Hosted workspace requires NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY, and MONGODB_URI.");
  }
  return true;
}
