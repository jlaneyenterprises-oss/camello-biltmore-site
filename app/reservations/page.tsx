import type { Metadata } from "next";
import { ReservationWidget } from "@/components/reservation-widget";
import { HoursDisplay } from "@/components/hours-display";
import { BreadcrumbSchema } from "@/components/structured-data/breadcrumb-schema";
import { FAQSchema } from "@/components/structured-data/faq-schema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve a table at Camello, the upscale Mexican restaurant in Phoenix's Biltmore neighborhood. Book through OpenTable or call (602) 456-9310. Walk-ins welcome.",
  alternates: { canonical: "/reservations" },
};

const faqs = [
  {
    question: "How far in advance can I book a reservation at Camello?",
    answer:
      "You can book a reservation up to 30 days in advance through OpenTable. For parties of 8 or more, we recommend calling us directly at (602) 456-9310 to ensure the best seating arrangement.",
  },
  {
    question: "What is the dress code at Camello?",
    answer:
      "Camello maintains an upscale casual dress code. We encourage guests to dress to impress — think stylish cocktail attire or smart casual. No shorts, flip-flops, or athletic wear please.",
  },
  {
    question: "Does Camello accommodate dietary restrictions?",
    answer:
      "Absolutely. Our menu features gluten-free, vegetarian, and vegan options clearly marked. Chef Julio and our kitchen team are experienced in accommodating allergies and dietary needs. Please let your server know or note your requirements when booking.",
  },
  {
    question: "What is Camello's cancellation policy?",
    answer:
      "We kindly ask for at least 4 hours notice if you need to cancel or modify your reservation. For large party bookings (8+), 24 hours notice is appreciated. You can cancel directly through OpenTable or by calling us.",
  },
  {
    question: "Does Camello offer private dining or event space?",
    answer:
      "Yes, Camello can accommodate private events and buyouts for up to 150 guests. Our space is perfect for corporate events, celebrations, and intimate gatherings. Contact us at info@camellobiltmore.com or visit our Events page for details.",
  },
  {
    question: "Is there parking available at Camello?",
    answer:
      "Yes, complimentary valet parking is available at The Esplanade at Biltmore. There is also ample self-parking in the Esplanade garage. We are located at 2525 E Camelback Rd, Phoenix, AZ 85016.",
  },
];

export default function ReservationsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Reservations", href: "/reservations" }]} />
      <FAQSchema faqs={faqs} />

      <section className="border-b border-border bg-secondary/30 stripe-pattern">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Reservations
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Secure your table at Camello for an evening of elevated Mexican
            cuisine and craft cocktails in Phoenix&apos;s Biltmore neighborhood.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <ReservationWidget />
            <div className="mt-8">
              <HoursDisplay />
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold">
              Frequently Asked Questions
            </h2>
            <Accordion className="mt-4">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </>
  );
}
