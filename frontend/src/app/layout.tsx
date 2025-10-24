import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import { getRestaurantConfig } from "@/features/restaurant/utils/restaurantUtils";
import StoreProvider from "./StoreProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const host = headersList.get("host") || "";
  const subdomain = host.split(".")[0];

  const validRestaurants = ["majestic", "pizzeria", "sushi", "burger"];
  const restaurantName = validRestaurants.includes(subdomain.toLowerCase())
    ? subdomain.toLowerCase()
    : null;

  if (restaurantName) {
    const config = getRestaurantConfig(restaurantName);
    if (config) {
      return {
        title: `${config.name} - Restaurant Gourmand | LeMarket.io`,
        description: config.description,
        keywords: [
          "restaurant",
          restaurantName,
          "livraison",
          "commande en ligne",
        ],
        openGraph: {
          title: `${config.name} - Restaurant Gourmand`,
          description: config.description,
          images: [`${config.imagesPath}/banner.jpeg`],
          type: "website",
        },
      };
    }
  }

  return {
    title: "LeMarket.io - Marketplace pour Restaurants",
    description:
      "Découvrez les meilleurs restaurants et commandez en ligne facilement",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <StoreProvider>
      <html lang="fr">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          {children}
        </body>
      </html>
    </StoreProvider>
  );
}
