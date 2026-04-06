import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { HoursDisplay } from "@/components/hours-display";
import { Button } from "@/components/ui/button";
import { restaurant } from "@/lib/restaurant-config";
import { menuSections } from "@/lib/menu-data";

const featuredDishes = menuSections
  .flatMap((s) => s.items)
  .filter((item) => item.featured);

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* About snippet — semantic completeness for AI citations */}
      <section className="stripe-pattern">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Where Mexico Meets the Biltmore
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Camello is an upscale Mexican restaurant and lounge located at The
            Esplanade in Phoenix&apos;s coveted Biltmore neighborhood. Opened in
            February 2026 by 151 Hospitality, the restaurant brings together the
            vibrant energy of Studio 54 and the bold, colorful architecture of
            Luis Barrag&aacute;n. Executive Chef Julio Mata, a native of
            Guaymas, Mexico, crafts a menu rooted in the coastal traditions of
            Sonora — from hand-pressed tortillas and slow-built moles to fresh
            seafood celebrating the Sea of Cortez. The space itself is a
            statement: hot magenta neon, cherry blossom trees, black-and-white
            marble floors, and a lounge atmosphere that pulses with life.
            Camello is dinner as theater, cocktails as art, and hospitality
            without pretension.
          </p>
        </div>
      </section>

      {/* Featured dishes */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              From Chef Julio&apos;s Kitchen
            </h2>
            <p className="mt-2 text-muted-foreground">
              Signature dishes rooted in tradition, elevated with modern technique
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDishes.slice(0, 4).map((dish) => (
              <div
                key={dish.name}
                className="group overflow-hidden rounded-xl border border-border transition-all hover:border-primary/30 hover:shadow-lg"
              >
                {dish.image && (
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-semibold">{dish.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {dish.description}
                  </p>
                  <p className="mt-2 font-medium text-primary">${dish.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button render={<Link href="/menu" />} variant="outline" size="lg">
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Visit Us
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                {restaurant.address.neighborhood}
                <br />
                {restaurant.address.full}
              </p>
              <p className="mt-2">
                <a
                  href={`tel:${restaurant.contact.phoneTel}`}
                  className="text-lg font-medium text-primary hover:underline"
                >
                  {restaurant.contact.phone}
                </a>
              </p>
              <div className="mt-8">
                <HoursDisplay />
              </div>
              <div className="mt-6">
                <Button render={<Link href="/reservations" />} className="neon-glow-box">
                  Reserve a Table
                </Button>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-border">
              <iframe
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Camello+Biltmore+Phoenix+AZ`}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Camello Biltmore location map"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-foreground py-20 text-background">
        <div className="absolute inset-0 stripe-pattern opacity-10" />
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl neon-glow">
            Your Table Awaits
          </h2>
          <p className="mt-4 text-lg text-background/70">
            Join us for an unforgettable evening of elevated Mexican cuisine,
            craft cocktails, and an atmosphere that comes alive after dark.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button render={<Link href="/reservations" />} size="lg" className="neon-glow-box px-8 text-lg">
              Reserve a Table
            </Button>
            <Button
              render={<Link href="/contact" />}
              variant="outline"
              size="lg"
              className="border-background/30 bg-transparent text-lg text-background hover:bg-background/10 hover:text-background px-8"
            >
              Get Directions
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
