import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nitheeshgovind.dev"),
  title: "Nitheesh Govind | Software Engineer",
  description:
    "Software engineer building scalable systems and practical SaaS tools for real businesses.",
  openGraph: {
    title: "Nitheesh Govind | Software Engineer",
    description:
      "Software engineer building scalable systems and practical SaaS tools for real businesses.",
    url: "https://nitheeshgovind.dev",
    siteName: "Nitheesh Govind",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Nitheesh Govind | Software Engineer",
    description:
      "Software engineer building scalable systems and practical SaaS tools for real businesses."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
