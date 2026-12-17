import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { IdeaHubProvider } from "@/context/IdeaHubContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/context/ToastContext";
import { Header } from "@/components/Header";
import { CommandPalette } from "@/components/CommandPalette";
import { Footer } from "@/components/Footer";
import { ToastContainer } from "@/components/ToastContainer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IdeaHub — Club Proposals & Discussions",
  description:
    "Propose club projects, events, and improvements. Vote on approved ideas and join the discussion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${display.variable}`}>
      <body>
        <ThemeProvider>
          <ToastProvider>
            <IdeaHubProvider>
              <a href="#main" className="skip-link">
                Skip to content
              </a>
              <Suspense fallback={<div style={{ height: 61 }} />}>
                <Header />
              </Suspense>
              <main id="main" tabIndex={-1} className="app-main">{children}</main>
              <Footer />
              <CommandPalette />
              <ToastContainer />
            </IdeaHubProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
