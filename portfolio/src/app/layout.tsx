import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aiden Carter — Fullstack Product Engineer",
  description:
    "Portfolio of Aiden Carter, a fullstack product engineer crafting immersive web experiences with TypeScript, React, Next.js, and cloud-native platforms.",
  metadataBase: new URL("https://agentic-83e33603.vercel.app"),
  openGraph: {
    title: "Aiden Carter — Fullstack Product Engineer",
    description:
      "Strategic builder crafting immersive web experiences with TypeScript, React, Next.js, and cloud-native platforms.",
    url: "https://agentic-83e33603.vercel.app",
    siteName: "Aiden Carter Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Aiden Carter — Fullstack Product Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aiden Carter — Fullstack Product Engineer",
    description:
      "Strategic builder crafting immersive web experiences with TypeScript, React, Next.js, and cloud-native platforms.",
    creator: "@aidencodes",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
