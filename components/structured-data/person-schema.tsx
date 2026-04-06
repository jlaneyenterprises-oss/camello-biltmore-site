import { restaurant } from "@/lib/restaurant-config";

export function ChefPersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${restaurant.url}/#chef`,
    name: restaurant.chef.name,
    jobTitle: restaurant.chef.title,
    worksFor: {
      "@type": "Restaurant",
      "@id": `${restaurant.url}/#restaurant`,
      name: restaurant.name,
    },
    birthPlace: {
      "@type": "Place",
      name: restaurant.chef.origin,
    },
    knowsAbout: [
      "Mexican cuisine",
      "Sonoran cooking",
      "Mole preparation",
      "Seafood",
      "Modern Mexican gastronomy",
      "Guaymas culinary traditions",
    ],
    description: restaurant.chef.bio,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
