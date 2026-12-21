import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://jindi.holdings";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Jindi Holdings | Technology, Innovation & Digital Businesses", template: "%s | Jindi Holdings" },
  description: "Jindi Holdings is a South African technology holding company building innovative digital businesses, empowering enterprises and creating opportunities through technology.",
  openGraph: { type: "website", locale: "en_ZA", siteName: "Jindi Holdings", images: [{ url: "/share-image.png", width: 1200, height: 630 }] },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { "@context": "https://schema.org", "@type": "Organization", name: "Jindi Holdings", url: siteUrl, logo: `${siteUrl}/jindi-horizontal.svg`, areaServed: "South Africa" };
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></body></html>;
}
