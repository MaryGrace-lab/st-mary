// app/layout.tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

const playfair = localFont({
  src: "../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2",
  variable: "--font-heading",
  weight: "400 900",
  display: "swap",
});

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "St. Mary Catholic Church, Obe – Benin City | Mass Times & Parish News",
    template: "%s | St. Mary Catholic Church, Obe",
  },
  description:
    "St. Mary Catholic Church, Obe Quarter, Sapele Road, Benin City. Mass times, sacraments, ministries, daily homilies and parish news. A parish of the Catholic Archdiocese of Benin City.",
  applicationName: "St. Mary Catholic Church",
  // NOTE: no canonical here. Each page sets its own, otherwise every page would point to the homepage.
  openGraph: {
    type: "website",
    siteName: "St. Mary Catholic Church",
    locale: "en_NG",
    title: "St. Mary Catholic Church, Obe – Benin City",
    description:
      "A parish of the Catholic Archdiocese of Benin City. Join us for Mass, sacraments, and community.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "St. Mary Catholic Church, Obe, Benin City" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "St. Mary Catholic Church, Obe – Benin City",
    description:
      "A parish of the Catholic Archdiocese of Benin City. Join us for Mass, sacraments, and community.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#1e3a8a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen font-sans bg-white text-gray-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-900 focus:text-white focus:rounded-md"
        >
          Skip to main content
        </a>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}