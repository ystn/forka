import { notFound } from "next/navigation";
import OrderPage from "@/features/order/pages/OrderPage";
import {
  getRestaurantFromHostname,
  getRestaurantConfig,
} from "@/features/restaurant/utils/restaurantUtils";
import LocalhostFallback from "@/components/LocalhostFallback";

export default async function Order() {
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

  return <OrderPage restaurantConfig={restaurantConfig} />;
}
