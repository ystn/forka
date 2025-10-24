export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  itemCount: number;
  href: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}

export interface AboutPageData {
  story: {
    title: string;
    description: string;
    foundedYear: number;
    image: string;
  };
  mission: {
    title: string;
    description: string;
    values: string[];
  };
  team: TeamMember[];
  testimonials: Testimonial[];
  stats: {
    yearsOfExperience: number;
    happyCustomers: number;
    dishesServed: number;
    awards: number;
  };
}

export interface RestaurantConfig {
  name: string;
  primaryColor: string;
  accentColor: string;
  description: string;
  logo: string;
  imagesPath: string;
}

export interface RestaurantData {
  heroSlides: HeroSlide[];
  categories: Category[];
  aboutPage?: AboutPageData;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  logo: string;
  bannerImage: string;
  address: string;
  phone: string;
  rating: number;
  categories: Category[];
  heroSlides: HeroSlide[];
}
