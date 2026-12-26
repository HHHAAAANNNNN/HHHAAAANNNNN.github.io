import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/layout/MotionProvider";
import GitaraPreview from "@/components/system/GitaraPreview";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";

const clashDisplay = localFont({
  src: [
    {
      path: "../public/fonts/clash-display-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/clash-display-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/clash-display-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/clash-display-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-clash",
  display: "swap",
  fallback: ["Inter", "Arial", "sans-serif"],
});

const defaultSiteUrl = "https://hhhaaaannnnn.github.io";

function resolveSiteUrl(value: string): string {
  try {
    return new URL(value).toString().replace(/\/$/, "");
  } catch {
    return defaultSiteUrl;
  }
}

const siteUrl = resolveSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL || site.siteUrl || defaultSiteUrl,
);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.metaTitle,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.productName,
  authors: [{ name: site.name }],
  keywords: [...site.keywords],
  icons: {
    icon: [
      { url: asset("/favicon.svg"), type: "image/svg+xml" },
      { url: asset("/favicon.ico"), sizes: "any" },
    ],
    apple: [{ url: asset("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    title: site.metaTitle,
    description: site.description,
    siteName: site.productName,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: site.metaTitle,
    description: site.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={clashDisplay.variable}>
      <body id="top">
        <MotionProvider>
          <a href="#main" className="skip-link">
            {site.skipLink}
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <GitaraPreview />
        </MotionProvider>
      </body>
    </html>
  );
}
