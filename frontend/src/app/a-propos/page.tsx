import { notFound } from "next/navigation";
import AboutPage from "@/features/restaurant/pages/AboutPage";
import { Layout } from "@/features/layout";
import {
  getRestaurantFromHostname,
  getRestaurantConfig,
  getRestaurantLayoutConfig,
} from "@/features/restaurant/utils/restaurantUtils";
import { getRestaurantAboutData } from "@/features/restaurant/services/restaurantDataService";
import LocalhostFallback from "@/components/LocalhostFallback";

export default async function About() {
  // Get restaurant name from subdomain
  const restaurantName = await getRestaurantFromHostname();

  if (!restaurantName) {
    // Show fallback page for localhost or invalid subdomains
    return <LocalhostFallback />;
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

  // Get about page data
  const aboutData = getRestaurantAboutData(restaurantName);
  if (!aboutData) {
    notFound();
  }

  return (
    <Layout restaurantConfig={layoutConfig}>
      <AboutPage aboutData={aboutData} restaurantConfig={restaurantConfig} />
    </Layout>
  );
}
