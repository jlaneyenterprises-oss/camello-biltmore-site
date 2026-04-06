import Link from "next/link";
import { restaurant } from "@/lib/restaurant-config";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-primary">
              Camello
            </h3>
            <p className="mt-2 text-sm text-background/70">
              {restaurant.tagline}
            </p>
            <p className="mt-4 text-sm text-background/60">
              {restaurant.address.neighborhood}
              <br />
              {restaurant.address.full}
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">
              Hours
            </h4>
            <dl className="mt-3 space-y-1 text-sm text-background/70">
              {restaurant.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4">
                  <dt>{h.day}</dt>
                  <dd>{h.open === "Closed" ? "Closed" : `${h.open} – ${h.close}`}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">
              Explore
            </h4>
            <nav className="mt-3 flex flex-col gap-2 text-sm text-background/70">
              <Link href="/menu" className="hover:text-primary transition-colors">Menu</Link>
              <Link href="/reservations" className="hover:text-primary transition-colors">Reservations</Link>
              <Link href="/about" className="hover:text-primary transition-colors">About</Link>
              <Link href="/events" className="hover:text-primary transition-colors">Private Events</Link>
              <Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">
              Connect
            </h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-background/70">
              <a
                href={restaurant.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Instagram
              </a>
              <a
                href={restaurant.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Facebook
              </a>
              <a
                href={`tel:${restaurant.contact.phoneTel}`}
                className="hover:text-primary transition-colors"
              >
                {restaurant.contact.phone}
              </a>
              <a
                href={`mailto:${restaurant.contact.email}`}
                className="hover:text-primary transition-colors"
              >
                {restaurant.contact.email}
              </a>
            </div>
            <div className="mt-6">
              <Link
                href={restaurant.openTable.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground neon-glow-box transition-colors hover:bg-primary/90"
              >
                Reserve on OpenTable
              </Link>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-background/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-background/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {restaurant.legalName}. All rights reserved.</p>
          <p>
            A{" "}
            <a
              href={restaurant.operator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              {restaurant.operator.name}
            </a>{" "}
            concept.
          </p>
        </div>
      </div>
    </footer>
  );
}
