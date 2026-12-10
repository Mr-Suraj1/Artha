import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { hostedWorkspace } from "@/lib/hosting";
import { HostedWorkspaceProvider } from "@/lib/workspace-provider";
import "./globals.css";
export const metadata: Metadata = {
    title: {
        default: "ARTHA — Financial Intelligence",
        template: "%s | ARTHA",
    },
    description: "Understand your money, build better habits, and make confident financial decisions with ARTHA.",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
    const content = hostedWorkspace() ? (
        <ClerkProvider
            signInUrl="/login"
            signUpUrl="/signup"
            signInFallbackRedirectUrl="/dashboard"
            signUpFallbackRedirectUrl="/dashboard"
            appearance={{ variables: {
                colorPrimary: "#c4afff",
                colorBackground: "#1b1730",
                colorForeground: "#faf7ff",
                colorMutedForeground: "#c0b8d7",
                colorInput: "#28213e",
                colorInputForeground: "#faf7ff",
            } }}
        >
            <HostedWorkspaceProvider>{children}</HostedWorkspaceProvider>
        </ClerkProvider>
    ) : children;
    return (<html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col">{content}</body>
    </html>);
}
