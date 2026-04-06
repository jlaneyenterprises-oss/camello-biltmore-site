import { restaurant } from "@/lib/restaurant-config";

interface EventData {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  image?: string;
}

export function EventSchema({ event }: { event: EventData }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    image: event.image,
    location: {
      "@type": "Place",
      name: restaurant.legalName,
      address: {
        "@type": "PostalAddress",
        streetAddress: restaurant.address.street,
        addressLocality: restaurant.address.city,
        addressRegion: restaurant.address.state,
        postalCode: restaurant.address.zip,
        addressCountry: "US",
      },
    },
    organizer: {
      "@type": "Organization",
      name: restaurant.operator.name,
      url: restaurant.operator.url,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
