import { notFound } from "next/navigation";
import RestaurantPage from "@/features/restaurant/pages/RestaurantPage";
import { LandingPage } from "@/features/landing";
import { Layout } from "@/features/layout";
import {
  getRestaurantFromHostname,
  getRestaurantConfig,
  getRestaurantLayoutConfig,
} from "@/features/restaurant/utils/restaurantUtils";
import { getRestaurantData } from "@/features/restaurant/services/restaurantDataService";

export default async function DynamicRestaurantPage() {
  // Get restaurant name from subdomain
  const restaurantName = await getRestaurantFromHostname();

  if (!restaurantName) {
    // Show landing page for main domain without subdomain
    return <LandingPage />;
  }

  // Get restaurant configuration
  const restaurantConfig = getRestaurantConfig(restaurantName);
  if (!restaurantConfig) {
    notFound();
  }

  // Get layout configuration
  const layoutConfig = getRestaurantLayoutConfig(restaurantName);
  if (!layoutConfig) {
    notFound();
  }

  // Get restaurant data (hero slides and categories)
  const restaurantData = getRestaurantData(restaurantName);
  if (!restaurantData) {
    notFound();
  }

  return (
    <Layout restaurantConfig={layoutConfig}>
      <RestaurantPage
        restaurantConfig={restaurantConfig}
        heroSlides={restaurantData.heroSlides}
        categories={restaurantData.categories}
      />
    </Layout>
  );
}
