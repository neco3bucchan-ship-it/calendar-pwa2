import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Providers from "./providers";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Google Calendar PWA",
  description: "スマホでかんたんスケジュール管理",
  manifest: "/manifest.json",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
  themeColor: "#2563eb",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Calendar",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={cn(inter.className, "min-h-screen bg-background antialiased")}>
        <main className="flex min-h-screen flex-col items-center justify-start bg-gray-50 sm:bg-gray-100">
          <div className="w-full max-w-md min-h-screen bg-white shadow-xl overflow-hidden">
            <Providers>{children}</Providers>
          </div>
        </main>
        <Toaster />
      </body>
    </html>
  );
}
