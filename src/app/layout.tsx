import type { Metadata } from "next";
import { Geist, Geist_Mono, Nova_Mono } from "next/font/google";
import localFont from "next/font/local";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import "./globals.css";

/* -----------------------------
   Body Fonts (Content)
------------------------------ */
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

/* -----------------------------
   Section Font (About / UI)
------------------------------ */
const novaMono = Nova_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-nova-mono",
  display: "swap",
});

/* -----------------------------
   Brand Font (ONLY for title)
------------------------------ */
const mango = localFont({
  src: "../fonts/Mango.otf",
  variable: "--font-mango",
  display: "swap",
});

/* -----------------------------
   Global SEO Metadata
------------------------------ */
export const metadata: Metadata = {
  title: {
    default: "ALBA Life Sciences",
    template: "%s | ALBA Life Sciences",
  },
  description:
    "ALBA Life Sciences provides end-to-end Clinical Development, Clinical Research, and Healthcare technology services for pharmaceutical and biotechnology industries.",
  keywords: [
    "ALBA Life Sciences",
    "clinical research services",
    "clinical data management",
    "pharmacovigilance",
    "biotechnology services",
    "healthcare consulting",
    "Pharmacy Management Services",
    "340B Advisory Services",
    "Contract Pharmacy Development",
    "Credentialing & Enrollment Services",
    "Healthcare Technology Solutions ",
  ],
  authors: [{ name: "ALBA Life Sciences" }],
  creator: "ALBA Life Sciences",
  metadataBase: new URL("https://www.albalifesciences.com"),
  openGraph: {
    title: "ALBA Life Sciences",
    description:
      "End-to-end Clinical Development & Healthcare solutions for Pharma and Bio-tech industries.",
    url: "https://www.albalifesciences.com",
    siteName: "ALBA Life Sciences",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ALBA Life Sciences",
    description:
      "Clinical Development & Healthcare solutions for Pharma and Bio-tech industries.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* -----------------------------
   Root Layout
------------------------------ */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={[
          geistSans.variable,
          geistMono.variable,
          novaMono.variable,
          mango.variable,
        ].join(" ")}
      >
        <Header />

        <main id="main-content">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
