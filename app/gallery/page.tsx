import type { Metadata } from "next";
import Image from "next/image";
import { BreadcrumbSchema } from "@/components/structured-data/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the stunning interiors, signature dishes, and vibrant atmosphere of Camello Biltmore — Phoenix's most theatrical Mexican restaurant.",
  alternates: { canonical: "/gallery" },
};

const interiorImages = [
  {
    src: "/images/interior/dining-room.jpg",
    alt: "Camello dining room with pink neon lighting, cherry blossom trees, and black-and-white marble floors",
    caption: "The Main Dining Room",
  },
  {
    src: "/images/interior/patio.jpg",
    alt: "Camello exterior patio with Camello logo and fire features",
    caption: "The Patio",
  },
  {
    src: "/images/interior/bar.jpg",
    alt: "Camello bar area with ambient lighting and craft cocktails",
    caption: "The Bar",
  },
  {
    src: "/images/interior/lounge.jpg",
    alt: "Camello lounge seating with zebra print upholstery and gold accents",
    caption: "The Lounge",
  },
];

const foodImages = [
  {
    src: "/images/food/chile-en-nogada.jpg",
    alt: "Chile en Nogada — roasted poblano stuffed with picadillo, walnut cream sauce, and pomegranate seeds",
    caption: "Chile en Nogada",
  },
  {
    src: "/images/food/mole-enchiladas.jpg",
    alt: "Mole Enchiladas — three enchiladas in 30-ingredient mole negro",
    caption: "Mole Enchiladas",
  },
  {
    src: "/images/food/sopes-trio.jpg",
    alt: "Sopes Trio — three hand-pressed corn sopes with assorted toppings",
    caption: "Sopes Trio",
  },
  {
    src: "/images/food/fish-tacos.jpg",
    alt: "Baja Fish Tacos — beer-battered cod with chipotle crema",
    caption: "Baja Fish Tacos",
  },
  {
    src: "/images/food/tres-moles.jpg",
    alt: "Tres Moles Plate — three signature moles over enchiladas",
    caption: "Tres Moles Plate",
  },
];

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Gallery", href: "/gallery" }]} />

      <section className="border-b border-border bg-secondary/30 stripe-pattern">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Step inside Camello — where Studio 54 glamour meets the bold colors
            of Luis Barrag&aacute;n, and every plate is a work of art.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Interior photos */}
        <h2 className="font-heading text-2xl font-bold">The Space</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interiorImages.map((img) => (
            <figure
              key={img.src}
              className="group overflow-hidden rounded-xl border border-border"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <figcaption className="p-3 text-sm text-muted-foreground">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Food photos */}
        <h2 className="mt-16 font-heading text-2xl font-bold">The Food</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {foodImages.map((img) => (
            <figure
              key={img.src}
              className="group overflow-hidden rounded-xl border border-border"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <figcaption className="p-3 text-sm text-muted-foreground">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
