import type { Metadata } from "next";
import { Great_Vibes, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { LocalBusinessJsonLd, WebsiteJsonLd } from "@/components/seo/JsonLd";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteUrl = "https://rituel-beaute.fr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rituel Beauté | Institut de Beauté & Bien-être à Roche la Molière",
    template: "%s | Rituel Beauté",
  },
  description:
    "Institut de beauté à Roche la Molière (42). Massages relaxants, soins du visage, épilations et onglerie. Prenez rendez-vous pour un moment de détente unique.",
  keywords: [
    "institut beauté Roche la Molière",
    "esthéticienne Saint-Étienne",
    "massage relaxant 42",
    "soin visage Loire",
    "épilation Roche la Molière",
    "onglerie 42230",
    "bien-être Saint-Étienne",
    "Rituel Beauté",
    "Ruth esthéticienne",
  ],
  authors: [{ name: "Rituel Beauté - Ruth" }],
  creator: "DIGITAL VISION",
  publisher: "Rituel Beauté",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Rituel Beauté",
    title: "Rituel Beauté | Institut de Beauté & Bien-être à Roche la Molière",
    description:
      "Institut de beauté à Roche la Molière (42). Massages relaxants, soins du visage, épilations et onglerie. Prenez rendez-vous pour un moment de détente unique.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rituel Beauté - Institut de Beauté à Roche la Molière",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rituel Beauté | Institut de Beauté & Bien-être",
    description:
      "Institut de beauté à Roche la Molière. Massages, soins du visage, épilations et onglerie.",
    images: ["/images/og-image.jpg"],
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
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    // À compléter avec vos codes de vérification
    // google: "votre-code-google",
    // yandex: "votre-code-yandex",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${greatVibes.variable} ${montserrat.variable}`}>
      <head>
        <LocalBusinessJsonLd />
        <WebsiteJsonLd />
      </head>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
