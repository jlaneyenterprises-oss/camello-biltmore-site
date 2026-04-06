import { restaurant } from "@/lib/restaurant-config";

export function ReservationWidget() {
  return (
    <div className="flex flex-col items-center gap-6 rounded-xl border border-border bg-card p-8 text-center neon-glow-box">
      <h2 className="font-heading text-2xl font-bold">Reserve Your Table</h2>
      <p className="max-w-md text-muted-foreground">
        Book your experience at Camello through OpenTable. Walk-ins are welcome
        but reservations are recommended, especially on Friday and Saturday
        evenings.
      </p>
      <a
        href={restaurant.openTable.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Book on OpenTable
      </a>
      <p className="text-sm text-muted-foreground">
        Or call us at{" "}
        <a
          href={`tel:${restaurant.contact.phoneTel}`}
          className="font-medium text-primary hover:underline"
        >
          {restaurant.contact.phone}
        </a>
      </p>
    </div>
  );
}
