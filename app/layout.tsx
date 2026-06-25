import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://seanpisethofficial.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sean Piseth Official | Cambodian Digital Creator",
  description:
    "Official website of Sean Piseth Official, Cambodian digital creator, gaming and lifestyle content creator, and social media personality.",
  keywords: [
    "Sean Piseth Official",
    "Sean Piseth",
    "Cambodian Creator",
    "Digital Creator",
    "Gaming Creator",
    "Lifestyle Creator",
    "Social Media Personality"
  ],
  authors: [{ name: "Sean Piseth Official", url: siteUrl }],
  creator: "Sean Piseth Official",
  publisher: "Sean Piseth Official",
  alternates: {
    canonical: siteUrl
  },
  openGraph: {
    title: "Sean Piseth Official | Cambodian Digital Creator",
    description:
      "Official website of Sean Piseth Official, Cambodian digital creator, gaming and lifestyle content creator, and social media personality.",
    url: siteUrl,
    siteName: "Sean Piseth Official",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/profile.svg",
        width: 1200,
        height: 1200,
        alt: "Sean Piseth Official profile image"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Sean Piseth Official | Cambodian Digital Creator",
    description:
      "Official website of Sean Piseth Official, Cambodian digital creator, gaming and lifestyle content creator, and social media personality.",
    images: ["/profile.svg"]
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#05060d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
