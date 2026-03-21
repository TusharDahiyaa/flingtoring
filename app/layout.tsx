//@ts-ignore
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import type { Metadata } from "next";
import type { ReactNode } from "react";

const BASE_URL = "https://www.flingtoringweddings.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Fling To Ring Weddings | Sydney Wedding Photographer",
    template: "%s | Fling To Ring Weddings",
  },
  description:
    "Sydney wedding photography studio. Natural, unposed coverage for ceremonies, receptions, elopements, and engagements across NSW.",
  keywords: [
    "Sydney wedding photographer",
    "wedding photography Sydney",
    "elopement photographer Sydney",
    "engagement shoot Sydney",
    "Surry Hills wedding photographer",
    "Fling To Ring Weddings",
  ],
  authors: [{ name: "Fling To Ring Weddings", url: BASE_URL }],
  creator: "Fling To Ring Weddings",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: BASE_URL,
    siteName: "Fling To Ring Weddings",
    title: "Fling To Ring Weddings | Sydney Wedding Photographer",
    description:
      "400+ weddings captured across Sydney. Natural light, honest emotion, no stiff posing.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fling To Ring Weddings: Sydney Wedding Photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fling To Ring Weddings | Sydney Wedding Photographer",
    description:
      "400+ weddings across Sydney. Natural, unposed photography for your whole day.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/flingtoringlogo.webp",
    shortcut: "/flingtoringlogo.webp",
    apple: "/flingtoringlogo.webp",
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="site-shell">
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
