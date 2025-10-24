import { headers } from "next/headers";
import { RestaurantLayoutConfig } from "@/features/layout/types";

export async function getRestaurantFromHostname(): Promise<string | null> {
  const headersList = await headers();
  const host = headersList.get("host") || "";

  // Extract subdomain (e.g., "majestic" from "majestic.domainname.com")
  const subdomain = host.split(".")[0];

  // List of valid restaurant names
  const validRestaurants = ["majestic", "pizzeria", "sushi", "burger"];

  // Return the subdomain if it's a valid restaurant, otherwise null
  return validRestaurants.includes(subdomain.toLowerCase())
    ? subdomain.toLowerCase()
    : null;
}

export function getRestaurantLayoutConfig(
  restaurantName: string
): RestaurantLayoutConfig | null {
  const restaurants: Record<string, RestaurantLayoutConfig> = {
    majestic: {
      name: "Majestic",
      primaryColor: "#00a2d3",
      accentColor: "#c5216a",
      socialMedia: [
        {
          platform: "instagram",
          url: "https://instagram.com/majestic_restaurant",
          label: "Suivez-nous sur Instagram",
        },
        {
          platform: "facebook",
          url: "https://facebook.com/majestic.restaurant",
          label: "Notre page Facebook",
        },
        {
          platform: "phone",
          url: "tel:+33123456789",
          label: "Appelez-nous",
        },
      ],
      announcement: {
        text: "Livraison gratuite dès 25€ - Nouveau menu disponible ! 🍔",
        isActive: true,
      },
      navLinks: [
        { label: "Accueil", href: "/" },
        { label: "Menu", href: "/menu" },
        { label: "À propos", href: "/a-propos" },
      ],
      footer: {
        headline: "Votre restaurant gourmand de confiance",
        description:
          "Découvrez nos burgers signature, gratins fondants et spécialités du monde préparés avec amour et des ingrédients de qualité premium.",
        address: "123 Rue de la Gastronomie, 75001 Paris",
        phone: "+33 1 23 45 67 89",
        email: "contact@majestic-restaurant.fr",
        legalLinks: [
          { label: "Mentions légales", href: "/legal" },
          { label: "Politique de confidentialité", href: "/privacy" },
          { label: "Conditions générales", href: "/terms" },
          { label: "RGPD", href: "/gdpr" },
        ],
      },
    },
    pizzeria: {
      name: "Pizzeria Italia",
      primaryColor: "#ff6b35",
      accentColor: "#004225",
      socialMedia: [
        {
          platform: "instagram",
          url: "https://instagram.com/pizzeria_italia",
          label: "Instagram Pizzeria Italia",
        },
        {
          platform: "facebook",
          url: "https://facebook.com/pizzeria.italia",
          label: "Facebook Pizzeria Italia",
        },
      ],
      announcement: {
        text: "Nouvelle pizza du chef disponible - Authenticité italienne garantie ! 🍕",
        isActive: true,
      },
      navLinks: [
        { label: "Accueil", href: "/" },
        { label: "Menu", href: "/menu" },
        { label: "À propos", href: "/about" },
      ],
      footer: {
        headline: "Authenticité italienne depuis 1985",
        description:
          "Découvrez nos pizzas authentiques préparées selon les traditions italiennes avec des ingrédients importés directement d'Italie.",
        address: "456 Avenue de Rome, 75015 Paris",
        phone: "+33 1 23 45 67 90",
        email: "ciao@pizzeria-italia.fr",
        legalLinks: [
          { label: "Mentions légales", href: "/legal" },
          { label: "Politique de confidentialité", href: "/privacy" },
          { label: "Conditions générales", href: "/terms" },
        ],
      },
    },
  };

  return restaurants[restaurantName] || null;
}

export function getRestaurantConfig(restaurantName: string) {
  const restaurants = {
    majestic: {
      name: "Majestic",
      primaryColor: "#00a2d3",
      accentColor: "#c5216a",
      description:
        "Restaurant gourmand spécialisé dans les burgers signature et gratins fondants",
      logo: "/images/majestic/logo.png",
      imagesPath: "/images/majestic",
    },
    // Add other restaurants here in the future
    pizzeria: {
      name: "Pizzeria Italia",
      primaryColor: "#ff6b35",
      accentColor: "#004225",
      description: "Pizzas authentiques et cuisine italienne traditionnelle",
      logo: "/images/pizzeria/logo.png",
      imagesPath: "/images/pizzeria",
    },
  };

  return restaurants[restaurantName as keyof typeof restaurants] || null;
}
