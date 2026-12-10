import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";
import { site } from "@/content/site";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://praptishrestha.com.np";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Prapti Shrestha | Actress, Model, Dancer & Performer",
  description: "Explore the official artist portfolio of Prapti Shrestha, a Nepali actress, model, dancer and performer available for films, music videos, advertisements and creative collaborations.",
  keywords: ["Prapti Shrestha", "Nepali Actress", "Nepali Model", "The Cartoonz Crew", "SEE Princess 2024", "Kangal Karodpati", "Nepali Dancer"],
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Prapti Shrestha | Artist Portfolio",
    description: "Actress, model, dancer and performer. Dream. Perform. Inspire.",
    type: "profile",
    locale: "en_US",
    url: "/",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Prapti Shrestha official artist portfolio" }]
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image.png"] },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { themeColor: "#f7f5ef", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    description: "Nepali actress, model, dancer and performer",
    jobTitle: ["Actress", "Model", "Dancer", "Performer"],
    image: `${baseUrl}${site.portrait}`,
    url: baseUrl,
    email: `mailto:${site.email}`,
    telephone: site.phoneHref,
    homeLocation: { "@type": "Place", name: site.detailedLocation },
    sameAs: Object.values(site.socials).filter(Boolean)
  };

  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
