import { restaurant } from "@/lib/restaurant-config";
import { menuSections } from "@/lib/menu-data";

export function RestaurantSchema() {
  const menuSchema = {
    "@type": "Menu",
    name: "Camello Menu",
    hasMenuSection: menuSections.map((section) => ({
      "@type": "MenuSection",
      name: section.name,
      description: section.description,
      hasMenuItem: section.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        description: item.description,
        offers: {
          "@type": "Offer",
          price: item.price,
          priceCurrency: "USD",
        },
        suitableForDiet: item.dietary?.map((d) => {
          const map: Record<string, string> = {
            GF: "https://schema.org/GlutenFreeDiet",
            V: "https://schema.org/VegetarianDiet",
            VG: "https://schema.org/VeganDiet",
          };
          return map[d];
        }).filter(Boolean),
      })),
    })),
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${restaurant.url}/#restaurant`,
    name: restaurant.name,
    alternateName: restaurant.legalName,
    description: restaurant.description,
    url: restaurant.url,
    telephone: restaurant.contact.phoneTel,
    priceRange: restaurant.priceRange,
    servesCuisine: restaurant.cuisine,
    acceptsReservations: "True",
    hasMenu: menuSchema,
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
    sameAs: restaurant.sameAs,
    image: `${restaurant.url}/images/interior/dining-room.jpg`,
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: restaurant.openTable.url,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Table Reservation",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
