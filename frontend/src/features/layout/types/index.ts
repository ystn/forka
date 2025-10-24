export interface SocialMediaLink {
  platform:
    | "instagram"
    | "facebook"
    | "twitter"
    | "youtube"
    | "tiktok"
    | "phone";
  url: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface RestaurantLayoutConfig {
  name: string;
  logo?: string;
  primaryColor: string;
  accentColor: string;
  socialMedia: SocialMediaLink[];
  announcement?: {
    text: string;
    isActive: boolean;
  };
  navLinks: NavLink[];
  footer: {
    headline: string;
    description: string;
    legalLinks: NavLink[];
    address?: string;
    phone?: string;
    email?: string;
  };
}

export interface LayoutProps {
  children: React.ReactNode;
  restaurantConfig: RestaurantLayoutConfig;
}
