import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saigon Deli | Authentic Vietnamese Delights in Tampa",
  description:
    "Counter-serve favorites from steaming pho to crispy banh mi at Saigon Deli in Tampa, FL. Women-owned, veteran-owned, and loved by thousands since 2018. Best Vietnamese Restaurant Tampa Bay 2020-21.",
  keywords: [
    "Vietnamese restaurant Tampa",
    "pho Tampa",
    "banh mi Tampa",
    "Saigon Deli",
    "Vietnamese food Tampa FL",
    "best pho Tampa Bay",
    "Vietnamese deli Tampa",
    "boba tea Tampa",
  ],
  openGraph: {
    title: "Saigon Deli | Authentic Vietnamese Delights in Tampa",
    description:
      "Counter-serve favorites from steaming pho to crispy banh mi — loved by thousands since 2018.",
    url: "https://saigondeli.com",
    siteName: "Saigon Deli",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Saigon Deli - Authentic Vietnamese Cuisine in Tampa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saigon Deli | Authentic Vietnamese Delights in Tampa",
    description:
      "Counter-serve favorites from steaming pho to crispy banh mi — loved by thousands since 2018.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://saigondeli.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Saigon Deli",
              image:
                "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=1200&h=630&fit=crop",
              "@id": "https://saigondeli.com",
              url: "https://saigondeli.com",
              telephone: "(813) 887-3888",
              address: {
                "@type": "PostalAddress",
                streetAddress: "3858 W Waters Ave",
                addressLocality: "Tampa",
                addressRegion: "FL",
                postalCode: "33614",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 28.0124,
                longitude: -82.4901,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "08:00",
                  closes: "16:00",
                },
              ],
              servesCuisine: "Vietnamese",
              priceRange: "$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.54",
                reviewCount: "2918",
                bestRating: "5",
              },
              award: "Best Vietnamese Restaurant - Tampa Bay Charity Register 2020-21",
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}