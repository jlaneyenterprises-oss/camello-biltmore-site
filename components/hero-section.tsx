import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-foreground">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/interior/dining-room.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* Neon glow accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
        <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl neon-glow">
          Camello
        </h1>
        <p className="mt-4 text-xl font-light tracking-widest uppercase text-white/80 sm:text-2xl">
          High Style, Low Attitude
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
          Upscale Mexican cuisine and craft cocktails in Phoenix&apos;s Biltmore
          neighborhood. A theatrical dining experience inspired by Studio 54 and
          the bold colors of Luis Barrag&aacute;n.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button
            render={<Link href="/reservations" />}
            size="lg"
            className="text-lg neon-glow-box px-8"
          >
            Reserve a Table
          </Button>
          <Button
            render={<Link href="/menu" />}
            variant="outline"
            size="lg"
            className="border-white/30 bg-transparent text-lg text-white hover:bg-white/10 hover:text-white px-8"
          >
            View Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
