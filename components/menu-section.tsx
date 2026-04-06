import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { type MenuSection as MenuSectionType, dietaryLabels } from "@/lib/menu-data";

export function MenuSectionDisplay({ section }: { section: MenuSectionType }) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <div className="mb-6">
        <h2 className="font-heading text-3xl font-bold">{section.name}</h2>
        {section.description && (
          <p className="mt-1 text-muted-foreground">{section.description}</p>
        )}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {section.items.map((item) => (
          <div
            key={item.name}
            className="group flex gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/30"
          >
            {item.image && (
              <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="96px"
                />
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold leading-tight">{item.name}</h3>
                <span className="flex-shrink-0 font-medium text-primary">
                  ${item.price}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              {item.dietary && item.dietary.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {item.dietary.map((d) => (
                    <Badge
                      key={d}
                      variant="secondary"
                      className="text-xs"
                    >
                      {dietaryLabels[d]}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
