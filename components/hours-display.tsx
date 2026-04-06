import { restaurant } from "@/lib/restaurant-config";

export function HoursDisplay() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="bg-primary/10 px-4 py-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
          Hours of Operation
        </h3>
      </div>
      <dl className="divide-y divide-border">
        {restaurant.hours.map((h) => {
          const isClosed = h.open === "Closed";
          return (
            <div
              key={h.day}
              className="flex items-center justify-between px-4 py-2.5 text-sm"
            >
              <dt className="font-medium">{h.day}</dt>
              <dd className={isClosed ? "text-muted-foreground" : ""}>
                {isClosed ? "Closed" : `${h.open} – ${h.close}`}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
