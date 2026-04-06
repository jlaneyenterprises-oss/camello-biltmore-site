import { restaurant } from "@/lib/restaurant-config";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${restaurant.url}/#localbusiness`,
    name: restaurant.legalName,
    description: restaurant.description,
    url: restaurant.url,
    telephone: restaurant.contact.phoneTel,
    priceRange: restaurant.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.street,
      addressLocality: restaurant.address.city,
      addressRegion: restaurant.address.state,
      postalCode: restaurant.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurant.geo.latitude,
      longitude: restaurant.geo.longitude,
    },
    openingHoursSpecification: restaurant.hours
      .filter((h) => h.schema)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day,
        opens: h.schema.split(" ")[1]?.split("-")[0],
        closes: h.schema.split(" ")[1]?.split("-")[1],
      })),
    hasMap: `https://www.google.com/maps?q=${restaurant.geo.latitude},${restaurant.geo.longitude}`,
    sameAs: restaurant.sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
