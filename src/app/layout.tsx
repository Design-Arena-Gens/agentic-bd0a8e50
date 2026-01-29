import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EduPipeline Agent | India School Sales CRM",
  description:
    "AI-assisted sales agent for managing school leads across India with automated lead generation, analytics, and integrations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} app-shell`}>
        <main className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-12">
          {children}
        </main>
      </body>
    </html>
  );
}
