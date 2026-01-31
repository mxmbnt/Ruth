"use client";

export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": "https://rituel-beaute.fr/#organization",
    name: "Rituel Beauté",
    description:
      "Institut de beauté à Roche la Molière proposant massages relaxants, soins du visage, épilations et onglerie dans un cadre chaleureux.",
    url: "https://rituel-beaute.fr",
    telephone: "",
    email: "rituel.beaute42@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "21 rue du Vercors",
      addressLocality: "Roche la Molière",
      postalCode: "42230",
      addressCountry: "FR",
      addressRegion: "Auvergne-Rhône-Alpes",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 45.4319,
      longitude: 4.3847,
    },
    image: "https://rituel-beaute.fr/images/og-image.jpg",
    priceRange: "€€",
    currenciesAccepted: "EUR",
    paymentAccepted: "Cash, Credit Card",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Monday",
        opens: "09:00",
        closes: "12:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Tuesday",
        opens: "09:00",
        closes: "18:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Wednesday",
        opens: "09:00",
        closes: "18:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Thursday",
        opens: "08:30",
        closes: "15:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "13:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: "Ruth",
      jobTitle: "Esthéticienne",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Roche la Molière",
      },
      {
        "@type": "City",
        name: "Saint-Étienne",
      },
      {
        "@type": "AdministrativeArea",
        name: "Loire",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nos prestations",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Massages",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Massage relaxant",
                description: "Massage détente pour libérer les tensions",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Soins du visage",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Soin visage complet",
                description: "Soin personnalisé adapté à votre type de peau",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Épilations",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Épilation à la cire",
                description: "Épilation douce et durable",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Onglerie",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pose de vernis semi-permanent",
                description: "Manucure professionnelle longue tenue",
              },
            },
          ],
        },
      ],
    },
    sameAs: [
      "https://www.facebook.com/rituelbeaute42",
      "https://www.instagram.com/rituelbeaute42",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function WebsiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://rituel-beaute.fr/#website",
    url: "https://rituel-beaute.fr",
    name: "Rituel Beauté",
    description: "Institut de beauté et bien-être à Roche la Molière",
    publisher: {
      "@id": "https://rituel-beaute.fr/#organization",
    },
    inLanguage: "fr-FR",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
