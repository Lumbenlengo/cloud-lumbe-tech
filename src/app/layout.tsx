import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://cloud.lumbetech.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lumbe Tech Cloud | AWS Cost Optimization and Security",
    template: "%s | Lumbe Tech Cloud",
  },
  description: "AWS Cost Optimization and Security Reviews for growing businesses. Start with a free AWS Cost Snapshot and work directly with the engineer.",
  applicationName: "Lumbe Tech Cloud",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      pt: "/pt/",
      fr: "/fr/",
      es: "/es/",
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Lumbe Tech Cloud",
    title: "Lumbe Tech Cloud | AWS Cost Optimization and Security",
    description: "Understand your AWS costs, review your security and work directly with the engineer.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Lumbe Tech Cloud | AWS Cost Optimization and Security",
    description: "AWS Cost Optimization and Security Reviews for growing businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7fafc",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
