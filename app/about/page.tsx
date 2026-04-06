import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { restaurant } from "@/lib/restaurant-config";
import { BreadcrumbSchema } from "@/components/structured-data/breadcrumb-schema";
import { ChefPersonSchema } from "@/components/structured-data/person-schema";
import { FAQSchema } from "@/components/structured-data/faq-schema";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Camello, the upscale Mexican restaurant at The Esplanade in Phoenix's Biltmore neighborhood. Meet Chef Julio Mata and the 151 Hospitality team behind the vision.",
  alternates: { canonical: "/about" },
};

const aboutFaqs = [
  {
    question: "Who owns Camello?",
    answer:
      "Camello is a concept by 151 Hospitality, founded by Rick Phillips and Peter Hearn. The team brings extensive experience in Phoenix's dining and nightlife scene to create a restaurant that combines upscale Mexican cuisine with a vibrant lounge atmosphere.",
  },
  {
    question: "Who is the chef at Camello?",
    answer:
      "Executive Chef Julio Mata leads the kitchen at Camello. A native of Guaymas, Mexico, Chef Mata brings decades of experience in Mexican cuisine, specializing in traditional Sonoran cooking techniques, mole preparation, and coastal seafood dishes.",
  },
  {
    question: "What is the atmosphere like at Camello?",
    answer:
      "Camello's design is described as 'Studio 54 meets Luis Barragán' — a theatrical, high-energy space with hot magenta neon lighting, cherry blossom trees, black-and-white marble floors, zebra print upholstery, and a pulsing lounge atmosphere. The tagline says it all: High Style, Low Attitude.",
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "About", href: "/about" }]} />
      <ChefPersonSchema />
      <FAQSchema faqs={aboutFaqs} />

      <section className="border-b border-border bg-secondary/30 stripe-pattern">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {restaurant.tagline}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Restaurant story */}
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold">
              A New Chapter in Phoenix Dining
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Camello opened its doors in February 2026 at The Esplanade in
                Phoenix&apos;s prestigious Biltmore neighborhood, introducing a
                dining experience unlike anything the city had seen. Created by
                151 Hospitality — the vision of Rick Phillips and Peter Hearn —
                Camello was designed to be more than a restaurant. It is a
                destination where food, design, and nightlife converge.
              </p>
              <p>
                The concept draws inspiration from two seemingly disparate
                worlds: the hedonistic glamour of Studio 54 and the profound,
                color-drenched architecture of Mexican modernist Luis
                Barrag&aacute;n. The result is a space that feels simultaneously
                theatrical and warm, electric and inviting. Hot magenta neon
                strips frame the dining room. Cherry blossom trees rise from the
                floor. Black-and-white diagonal marble tiles stretch beneath
                gold-trimmed tables and zebra-print banquettes.
              </p>
              <p>
                But for all its visual drama, Camello&apos;s soul lives in the
                kitchen. Executive Chef Julio Mata, a native of Guaymas on
                Mexico&apos;s Sea of Cortez coast, brings a deep reverence for
                the ingredients and traditions of Sonoran and Mexican coastal
                cuisine. His menu is built on respect — moles constructed over
                three days, tortillas pressed by hand, seafood sourced with the
                same care his family gave to the catch in Guaymas.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src="/images/interior/dining-room.jpg"
              alt="Camello Biltmore dining room with pink neon lighting and cherry blossom trees"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Chef bio */}
        <section id="chef" className="mt-20 scroll-mt-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl lg:order-2">
              <Image
                src="/images/interior/patio.jpg"
                alt="Camello patio with fire features"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="lg:order-1">
              <h2 className="font-heading text-3xl font-bold">
                Chef Julio Mata
              </h2>
              <p className="mt-1 text-lg text-primary font-medium">
                {restaurant.chef.title}
              </p>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>{restaurant.chef.bio}</p>
                <p>
                  At Camello, Chef Mata&apos;s signature dishes tell the story
                  of his heritage. The Chile en Nogada — a roasted poblano
                  stuffed with picadillo, draped in walnut cream, and crowned
                  with pomegranate seeds — is a tribute to Mexico&apos;s
                  culinary identity. His three-mole plate showcases negro, rojo,
                  and verde moles, each one a multi-day labor of love. And the
                  ceviche de camar&oacute;n arrives with the bright, clean
                  flavors of the Sea of Cortez, a direct connection to
                  Guaymas.
                </p>
                <p>
                  &ldquo;I cook to honor where I come from,&rdquo; Chef Mata
                  says. &ldquo;Every ingredient has a story. Every recipe is a
                  conversation between the past and the present.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 151 Hospitality */}
        <section className="mt-20">
          <h2 className="font-heading text-3xl font-bold">
            151 Hospitality
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
            <p>
              151 Hospitality is the Phoenix-based hospitality group behind
              Camello. Founded by Rick Phillips and Peter Hearn, the company
              specializes in creating immersive dining and nightlife experiences
              that push the boundaries of what a restaurant can be. Their
              philosophy is simple but ambitious: pair world-class food with
              unforgettable atmosphere, and make everyone feel welcome.
            </p>
            <p>
              With Camello, 151 Hospitality brings their signature approach to
              Mexican cuisine — combining Chef Julio Mata&apos;s culinary
              mastery with a space that transforms every visit into an event.
            </p>
          </div>
        </section>

        <div className="mt-16 text-center">
          <Button render={<Link href="/reservations" />} size="lg" className="neon-glow-box">
            Experience Camello
          </Button>
        </div>
      </div>
    </>
  );
}
