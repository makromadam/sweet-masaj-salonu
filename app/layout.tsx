import type { Metadata, Viewport } from "next";
import { Lora, Manrope } from "next/font/google";
import "./globals.css";
import { getCanonicalUrl, getSiteUrl, seoConfig, shouldIndex } from "@/config/seo";
import { TrackingProvider } from "@/components/tracking/TrackingProvider";

const lora = Lora({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const indexingEnabled = shouldIndex();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: seoConfig.title,
  description: seoConfig.description,
  alternates: {
    canonical: getCanonicalUrl(),
  },
  openGraph: {
    title: seoConfig.ogTitle,
    description: seoConfig.ogDescription,
    url: getCanonicalUrl(),
    siteName: "Sweet Masaj Salonu",
    locale: seoConfig.locale,
    type: "website",
  },
  robots: indexingEnabled
    ? {
        index: true,
        follow: true,
      }
    : {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F1E7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${lora.variable} ${manrope.variable}`}>
      <body className="font-[family-name:var(--font-body)] antialiased">
        <TrackingProvider />
        {children}
      </body>
    </html>
  );
}
