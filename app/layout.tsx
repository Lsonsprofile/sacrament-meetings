
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const instant = false;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },

  description:
    "Plan, organize, and view sacrament meeting programs for your ward. Manage meeting schedules and details in one place.",

  metadataBase: new URL(
  "https://sacrament-meetings-4db8s0xka-lsonsprofiles-projects.vercel.app/"
  ),

  openGraph: {
    title: "Sacrament Meeting Planner",
    description:
      "Plan, organize, and view sacrament meeting programs for your ward. Manage meeting schedules and details in one place.",
    siteName: "Sacrament Meeting Planner",
    images: [
      {
        url: "/opengraph-image.webp",
        width: 1200,
        height: 630,
        alt: "Sacrament Meeting Planner",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sacrament Meeting Planner",
    description:
      "Plan, organize, and view sacrament meeting programs for your ward. Manage meeting schedules and details in one place.",
    images: ["/opengraph-image.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} font-sans`}>
      <body className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
