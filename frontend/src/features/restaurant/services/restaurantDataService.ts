import { HeroSlide, Category, AboutPageData } from "../types";

export function getRestaurantData(restaurantName: string) {
  const restaurantData = {
    majestic: {
      heroSlides: [
        {
          id: "1",
          title: "Bienvenue chez Majestic",
          description:
            "Découvrez nos créations gourmandes qui font vibrer vos papilles avec des saveurs uniques et authentiques",
          image: "/images/majestic/banner.jpeg",
          ctaText: "Commander maintenant",
          ctaLink: "/menu",
        },
        {
          id: "2",
          title: "Nos Burgers Signature",
          description:
            "Des burgers artisanaux préparés avec amour et des ingrédients de qualité premium pour une expérience gustative exceptionnelle",
          image: "/images/majestic/burgers-maison/le-frenchie-fondant.jpeg",
          ctaText: "Commander maintenant",
          ctaLink: "/commander",
        },
        {
          id: "3",
          title: "Gratins Fondants",
          description:
            "Nos gratins crémeux qui réchauffent le cœur, parfaits pour partager des moments conviviaux entre amis",
          image:
            "/images/majestic/creamy-gratin-club/creamy-chicken-gratin.jpeg",
          ctaText: "Commander maintenant",
          ctaLink: "/commander",
        },
      ] as HeroSlide[],
      categories: [
        {
          id: "burgers-maison",
          name: "Burgers Maison",
          description:
            "Nos créations signature avec des ingrédients frais et des sauces maison qui font toute la différence",
          image: "/images/majestic/burgers-maison/the-big-bbq.jpeg",
          itemCount: 8,
          href: "/commander",
        },
        {
          id: "creamy-gratin-club",
          name: "Creamy Gratin Club",
          description:
            "Des gratins généreux et fondants qui vous transportent au paradis de la gourmandise",
          image: "/images/majestic/creamy-gratin-club/gratin-tartiflette.jpeg",
          itemCount: 7,
          href: "/commander",
        },
        {
          id: "sandwichs",
          name: "Sandwichs Gourmets",
          description:
            "Une sélection de sandwichs savoureux préparés avec des produits de qualité et beaucoup de créativité",
          image: "/images/majestic/sandwich/menu-majestic-empire.jpeg",
          itemCount: 15,
          href: "/commander",
        },
        {
          id: "baguettes",
          name: "Baguettes Signature",
          description:
            "Nos baguettes croustillantes garnies généreusement pour satisfaire toutes vos envies",
          image: "/images/majestic/baguette/baguette-kefta-signature.jpeg",
          itemCount: 5,
          href: "/commander",
        },
        {
          id: "saveurs-du-monde",
          name: "Saveurs du Monde",
          description:
            "Un voyage culinaire à travers les continents avec des plats authentiques qui éveillent vos sens",
          image: "/images/majestic/saveurs-du-monde/riz-indo-fusion.jpeg",
          itemCount: 4,
          href: "/commander",
        },
        {
          id: "burger-classic",
          name: "Burger Classic",
          description:
            "Les grands classiques revisités avec notre touche unique pour un plaisir garanti à chaque bouchée",
          image: "/images/majestic/burger-classic/menu-chicken-burger.jpeg",
          itemCount: 6,
          href: "/commander",
        },
      ] as Category[],
      aboutPage: {
        story: {
          title: "Notre Histoire",
          description:
            "Fondé en 2018 par une équipe de passionnés de gastronomie, Majestic est né d'un rêve simple : créer des moments culinaires exceptionnels dans une ambiance chaleureuse et conviviale.\n\nNotre voyage a commencé avec une vision claire : proposer des burgers artisanaux et des gratins fondants préparés avec des ingrédients de qualité premium, tout en conservant l'authenticité des saveurs traditionnelles.\n\nAujourd'hui, nous sommes fiers d'être reconnus comme l'une des adresses incontournables pour les amateurs de bonne cuisine. Chaque plat raconte une histoire, chaque bouchée est une expérience.",
          foundedYear: 2018,
          image: "/images/majestic/about/story.jpeg",
        },
        mission: {
          title: "Notre Mission & Nos Valeurs",
          description:
            "Chez Majestic, nous croyons que la gastronomie est un art qui rassemble les gens. Notre mission est de créer des expériences culinaires mémorables en alliant innovation, tradition et passion.",
          values: [
            "Qualité Premium",
            "Innovation Culinaire",
            "Service Exceptionnel",
            "Ingrédients Locaux",
            "Passion Authentique",
            "Expérience Client",
          ],
        },
        team: [
          {
            id: "chef-antoine",
            name: "Antoine Dubois",
            role: "Chef Exécutif",
            image: "/images/majestic/team/chef-antoine.jpeg",
            description:
              "Avec plus de 15 ans d'expérience dans la haute gastronomie, Antoine apporte sa créativité et son expertise pour créer nos plats signature.",
          },
          {
            id: "manager-sophie",
            name: "Sophie Martin",
            role: "Directrice",
            image: "/images/majestic/team/manager-sophie.jpeg",
            description:
              "Sophie veille à ce que chaque client vive une expérience exceptionnelle, de l'accueil au service en salle.",
          },
          {
            id: "chef-patissier-lucas",
            name: "Lucas Petit",
            role: "Chef Pâtissier",
            image: "/images/majestic/team/chef-patissier-lucas.jpeg",
            description:
              "Lucas sublime nos desserts avec des créations originales qui éveillent les papilles et enchantent les yeux.",
          },
        ],
        testimonials: [
          {
            id: "avis-1",
            name: "Marie Lemaire",
            text: "Une expérience culinaire absolument fantastique ! Les burgers sont d'une qualité exceptionnelle et l'ambiance est très chaleureuse. Je recommande vivement !",
            rating: 5,
            date: "2024-09-15",
          },
          {
            id: "avis-2",
            name: "Thomas Bernard",
            text: "Le service est impeccable et les gratins sont tout simplement délicieux. C'est devenu notre restaurant préféré pour les sorties en famille.",
            rating: 5,
            date: "2024-09-10",
          },
          {
            id: "avis-3",
            name: "Claire Rousseau",
            text: "L'équipe est adorable et les plats sont préparés avec beaucoup de soin. On sent la passion dans chaque bouchée. Bravo !",
            rating: 5,
            date: "2024-09-05",
          },
        ],
        stats: {
          yearsOfExperience: 6,
          happyCustomers: 15000,
          dishesServed: 50000,
          awards: 3,
        },
      } as AboutPageData,
    },
    // Add other restaurants here
    pizzeria: {
      heroSlides: [
        {
          id: "1",
          title: "Benvenuti alla Pizzeria Italia",
          description:
            "Savourez nos pizzas authentiques préparées selon les traditions italiennes",
          image: "/images/pizzeria/banner.jpeg",
          ctaText: "Commandez maintenant",
          ctaLink: "/menu",
        },
      ] as HeroSlide[],
      categories: [
        {
          id: "pizzas-classiques",
          name: "Pizzas Classiques",
          description:
            "Nos pizzas traditionnelles préparées avec des ingrédients frais importés d'Italie",
          image: "/images/pizzeria/pizzas/margherita.jpeg",
          itemCount: 12,
          href: "/menu/pizzas-classiques",
        },
      ] as Category[],
      aboutPage: {
        story: {
          title: "Notre Storia",
          description:
            "Depuis 1985, la Pizzeria Italia perpétue les traditions culinaires authentiques de l'Italie du Sud.\n\nFondée par la famille Rossi, notre pizzeria vous transporte directement en Italie grâce à nos recettes transmises de génération en génération.",
          foundedYear: 1985,
          image: "/images/pizzeria/about/story.jpeg",
        },
        mission: {
          title: "Authenticité & Tradition",
          description:
            "Notre mission est de vous faire découvrir la véritable pizza italienne, préparée avec passion et des ingrédients importés directement d'Italie.",
          values: [
            "Authenticité",
            "Tradition",
            "Qualité",
            "Passion",
            "Famille",
            "Italie",
          ],
        },
        team: [
          {
            id: "chef-marco",
            name: "Marco Rossi",
            role: "Pizzaiolo",
            image: "/images/pizzeria/team/chef-marco.jpeg",
            description:
              "Marco perpétue la tradition familiale avec 20 ans d'expérience dans l'art de la pizza napolitaine.",
          },
        ],
        testimonials: [
          {
            id: "avis-pizza-1",
            name: "Giuseppe Milano",
            text: "Finalmente una vera pizza italiana! Mi ricorda la mia nonna.",
            rating: 5,
            date: "2024-09-20",
          },
        ],
        stats: {
          yearsOfExperience: 39,
          happyCustomers: 25000,
          dishesServed: 80000,
          awards: 2,
        },
      } as AboutPageData,
    },
  };

  return restaurantData[restaurantName as keyof typeof restaurantData] || null;
}

export function getRestaurantAboutData(
  restaurantName: string
): AboutPageData | null {
  const data = getRestaurantData(restaurantName);
  return data?.aboutPage || null;
}
