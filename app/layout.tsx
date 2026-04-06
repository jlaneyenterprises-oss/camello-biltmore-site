import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RestaurantSchema } from "@/components/structured-data/restaurant-schema";
import { OrganizationSchema } from "@/components/structured-data/organization-schema";
import { LocalBusinessSchema } from "@/components/structured-data/local-business-schema";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Camello | Upscale Mexican Restaurant & Lounge | Phoenix Biltmore",
    template: "%s | Camello Biltmore",
  },
  description:
    "Camello is an upscale Mexican restaurant and lounge in Phoenix's Biltmore neighborhood. Chef Julio Mata serves elevated cuisine rooted in Guaymas, Mexico. High Style, Low Attitude.",
  keywords: [
    "Camello",
    "Camello Biltmore",
    "Mexican restaurant Phoenix",
    "upscale Mexican food",
    "Biltmore dining",
    "Phoenix restaurant",
    "Chef Julio Mata",
    "151 Hospitality",
    "Mexican lounge Phoenix",
    "Camelback restaurant",
  ],
  metadataBase: new URL("https://camellobiltmore.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Camello Biltmore",
    title: "Camello | Upscale Mexican Restaurant & Lounge | Phoenix Biltmore",
    description:
      "Upscale Mexican cuisine and craft cocktails in Phoenix's Biltmore neighborhood. A theatrical dining experience. High Style, Low Attitude.",
    images: [{ url: "/images/interior/dining-room.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Camello | Upscale Mexican Restaurant & Lounge",
    description:
      "Upscale Mexican cuisine and craft cocktails in Phoenix's Biltmore neighborhood.",
    images: ["/images/interior/dining-room.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RestaurantSchema />
        <OrganizationSchema />
        <LocalBusinessSchema />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
