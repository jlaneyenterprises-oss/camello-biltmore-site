import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { restaurant } from "@/lib/restaurant-config";
import { BreadcrumbSchema } from "@/components/structured-data/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Private Events",
  description:
    "Host your next event at Camello Biltmore. Our stunning Mexican restaurant in Phoenix accommodates private dining, corporate events, and celebrations for up to 150 guests.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Events", href: "/events" }]} />

      <section className="border-b border-border bg-secondary/30 stripe-pattern">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Private Events
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            From intimate gatherings to full-venue buyouts, Camello provides a
            stunning backdrop for your most memorable occasions.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold">
              Your Event, Our Stage
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Camello&apos;s theatrical space — with its hot magenta neon,
                cherry blossom trees, and dramatic black-and-white marble floors
                — transforms any event into an unforgettable experience. Our
                team works with you to create custom menus, cocktail programs,
                and ambiance tailored to your vision.
              </p>
              <p>
                Whether you&apos;re planning a corporate dinner, a milestone
                celebration, a product launch, or a rehearsal dinner, our events
                team ensures every detail is perfect.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold">Capacity</h3>
                <p className="mt-1 text-muted-foreground">
                  Up to 150 guests for a full buyout. Semi-private spaces
                  available for groups of 20-50.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold">Custom Menus</h3>
                <p className="mt-1 text-muted-foreground">
                  Chef Julio works with you to design a bespoke menu featuring
                  the finest Mexican cuisine. Cocktail packages and wine pairings
                  available.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold">A/V & Entertainment</h3>
                <p className="mt-1 text-muted-foreground">
                  Full sound system, ambient lighting control, DJ setup options,
                  and presentation capabilities for corporate events.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold">Inquire About Your Event</h3>
              <p className="mt-2 text-muted-foreground">
                Contact our events team to discuss your vision and availability.
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <Button render={<a href={`mailto:${restaurant.contact.email}?subject=Private Event Inquiry`} />} className="neon-glow-box">
                  Email Us
                </Button>
                <Button render={<a href={`tel:${restaurant.contact.phoneTel}`} />} variant="outline">
                  Call {restaurant.contact.phone}
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/interior/dining-room.jpg"
                alt="Camello dining room set up for a private event"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/interior/patio.jpg"
                alt="Camello outdoor patio with fire features"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
