import type { Metadata } from "next";
import "./globals.css";
import { school } from "@/lib/data/school";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/next";
const siteUrl = "https://www.navbharatpublicschool.info";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${school.name} | CBSE School in Gopalganj, Bihar`,
    template: `%s | ${school.name}`,
  },
  description:
    "Navbharat Public School is a CBSE-affiliated school in Sukulwan Bajar, Gopalganj, Bihar, offering quality education from Nursery to Class 8 since 2016.",
  keywords: [
    "Navbharat Public School",
    "CBSE school Gopalganj",
    "CBSE school Bihar",
    "school in Sukulwan Bajar",
    "Nursery to Class 8 school",
    "best school Gopalganj",
  ],
  authors: [{ name: school.name }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: school.name,
    title: `${school.name} | CBSE School in Gopalganj, Bihar`,
    description:
      "A CBSE-affiliated school in Gopalganj, Bihar, nurturing students from Nursery to Class 8 since 2016.",
    images: [
      {
        url: "/hero/hero-poster.jpg",
        width: 960,
        height: 542,
        alt: school.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${school.name} | CBSE School in Gopalganj, Bihar`,
    description:
      "A CBSE-affiliated school in Gopalganj, Bihar, nurturing students from Nursery to Class 8 since 2016.",
    images: ["/hero/hero-poster.jpg"],
  },
  icons: {
    icon: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Google Search Console: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in your
  // environment to the content value Search Console gives you for the
  // "HTML tag" verification method — no code changes needed.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: school.name,
    alternateName: school.shortName,
    description:
      "A CBSE-affiliated school offering education from Nursery to Class 8.",
    url: siteUrl,
    logo: `${siteUrl}/logo.jpeg`,
    image: `${siteUrl}/hero/hero-poster.jpg`,
    foundingDate: String(school.established),
    address: {
      "@type": "PostalAddress",
      streetAddress: school.address.line1,
      addressLocality: "Gopalganj",
      addressRegion: "Bihar",
      postalCode: "841428",
      addressCountry: "IN",
    },
    telephone: school.phone,
    email: school.email,
    sameAs: [school.youtubeUrl],
    areaServed: "Gopalganj, Bihar",
  };

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a href="#top" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <WhatsAppButton />
        <GoogleAnalytics />
        <Analytics />
      </body>
    </html>
  );
}
