import type { Metadata } from "next";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@next/third-parties/google';

const siteUrl = "https://www.queenlens.lk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Queenlens Photography | Wedding & Portrait Photographers in Sri Lanka",
    template: "%s | Queenlens Photography",
  },
  description:
    "Queenlens Photography offers professional wedding, portrait, baby, birthday, graduation, and event photography across Sri Lanka. Book a shoot with our Colombo and Kandy based team.",
  authors: [{ name: "Queenlens Photography" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: siteUrl,
    siteName: "Queenlens Photography",
    title: "Queenlens Photography | Wedding & Portrait Photographers in Sri Lanka",
    description:
      "Professional wedding, portrait, baby, birthday, graduation, and event photography in Sri Lanka.",
    images: [
      {
        url: "/images/logo/brand.png",
        alt: "Queenlens Photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Queenlens Photography | Wedding & Portrait Photographers in Sri Lanka",
    description:
      "Professional wedding, portrait, baby, birthday, graduation, and event photography in Sri Lanka.",
    images: ["/images/logo/brand.png"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Queenlens Photography",
  "image": `${siteUrl}/images/logo/brand.png`,
  "url": siteUrl,
  "telephone": "+94719991164",
  "email": "queenlens024@gmail.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "LK",
  },
  "areaServed": [
    { "@type": "Country", "name": "Sri Lanka" },
    { "@type": "City", "name": "Colombo" },
    { "@type": "City", "name": "Kandy" },
  ],
  "sameAs": [
    "https://www.facebook.com/profile.php?id=61562502455213&mibextid=ZbWKwL",
    "https://www.instagram.com/queenlens_photography/profilecard/?igsh=ZHp4OWM0enJraDlv",
    "https://youtube.com/@queenlensphotography?si=JYjRN8jpF-EA9mZ4",
    "https://www.tiktok.com/@queenlens_photography",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
        <SpeedInsights />
        <Analytics />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
