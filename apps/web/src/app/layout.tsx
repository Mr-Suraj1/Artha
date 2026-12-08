import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
    title: {
        default: "ARTHA — Financial Intelligence",
        template: "%s | ARTHA",
    },
    description: "Understand your money, build better habits, and make confident financial decisions with ARTHA.",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
    return (<html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>);
}
