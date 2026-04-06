import type { Metadata } from "next";
import Link from "next/link";
import { menuSections } from "@/lib/menu-data";
import { MenuSectionDisplay } from "@/components/menu-section";
import { BreadcrumbSchema } from "@/components/structured-data/breadcrumb-schema";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the Camello menu featuring elevated Mexican cuisine by Chef Julio Mata. From hand-pressed sopes and mole enchiladas to craft mezcal cocktails, every dish honors the traditions of Guaymas, Mexico.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Menu", href: "/menu" }]} />

      {/* Page header */}
      <section className="border-b border-border bg-secondary/30 stripe-pattern">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Our Menu
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Chef Julio Mata&apos;s menu at Camello celebrates the bold flavors
            of Guaymas, Mexico and the coastal traditions of Sonora. Every dish
            is crafted with intention — from moles built over three days to
            hand-pressed tortillas and seafood that honors the Sea of Cortez.
          </p>
          {/* Section jump links */}
          <nav className="mt-6 flex flex-wrap gap-2">
            {menuSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                {section.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Menu sections */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {menuSections.map((section) => (
            <MenuSectionDisplay key={section.id} section={section} />
          ))}
        </div>

        {/* Dietary legend */}
        <div className="mt-16 rounded-lg border border-border bg-card p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Dietary Key
          </h3>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span><strong>GF</strong> — Gluten-Free</span>
            <span><strong>V</strong> — Vegetarian</span>
            <span><strong>VG</strong> — Vegan</span>
            <span><strong>SF</strong> — Seafood</span>
            <span><strong>SP</strong> — Spicy</span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Please inform your server of any allergies or dietary restrictions.
            We are happy to accommodate.
          </p>
        </div>

        <div className="mt-12 text-center">
          <Button render={<Link href="/reservations" />} size="lg" className="neon-glow-box">
            Reserve a Table
          </Button>
        </div>
      </div>
    </>
  );
}
