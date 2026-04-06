import { restaurant } from "@/lib/restaurant-config";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${restaurant.url}/#organization`,
    name: restaurant.operator.name,
    url: restaurant.operator.url,
    founder: restaurant.operator.founders.map((name) => ({
      "@type": "Person",
      name,
    })),
    brand: {
      "@type": "Brand",
      name: restaurant.name,
      slogan: restaurant.tagline,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
