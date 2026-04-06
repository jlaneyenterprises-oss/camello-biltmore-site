import type { Metadata } from "next";
import { restaurant } from "@/lib/restaurant-config";
import { HoursDisplay } from "@/components/hours-display";
import { BreadcrumbSchema } from "@/components/structured-data/breadcrumb-schema";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Find Camello at 2525 E Camelback Rd, Phoenix, AZ 85016 in The Esplanade at Biltmore. Hours, phone, directions, and contact information.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", href: "/contact" }]} />

      <section className="border-b border-border bg-secondary/30 stripe-pattern">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Contact & Directions
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            We&apos;d love to hear from you. Find us at The Esplanade in
            Phoenix&apos;s Biltmore neighborhood.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-heading text-2xl font-bold">Location</h2>
              <address className="mt-3 not-italic text-muted-foreground leading-relaxed">
                <p className="font-medium text-foreground">{restaurant.legalName}</p>
                <p>{restaurant.address.neighborhood}</p>
                <p>{restaurant.address.street}</p>
                <p>
                  {restaurant.address.city}, {restaurant.address.state}{" "}
                  {restaurant.address.zip}
                </p>
              </address>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold">Get in Touch</h2>
              <div className="mt-3 space-y-2 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Phone:</strong>{" "}
                  <a
                    href={`tel:${restaurant.contact.phoneTel}`}
                    className="text-primary hover:underline"
                  >
                    {restaurant.contact.phone}
                  </a>
                </p>
                <p>
                  <strong className="text-foreground">Email:</strong>{" "}
                  <a
                    href={`mailto:${restaurant.contact.email}`}
                    className="text-primary hover:underline"
                  >
                    {restaurant.contact.email}
                  </a>
                </p>
                <p>
                  <strong className="text-foreground">Instagram:</strong>{" "}
                  <a
                    href={restaurant.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    @camellobiltmore
                  </a>
                </p>
              </div>
            </div>

            <HoursDisplay />

            <div>
              <h2 className="font-heading text-2xl font-bold">Parking</h2>
              <p className="mt-3 text-muted-foreground">
                Complimentary valet parking is available at The Esplanade at
                Biltmore. Self-parking is also available in the Esplanade
                parking garage.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                render={
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${restaurant.geo.latitude},${restaurant.geo.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                className="neon-glow-box"
              >
                Get Directions
              </Button>
              <Button render={<a href={`tel:${restaurant.contact.phoneTel}`} />} variant="outline">
                Call Us
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-xl border border-border">
            <iframe
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Camello+Biltmore+Phoenix+AZ`}
              width="100%"
              height="600"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Camello Biltmore location map"
            />
          </div>
        </div>
      </div>
    </>
  );
}
