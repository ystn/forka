"use client";

import { useMemo } from "react";
import OrderContainer from "../components/OrderContainer";
import OrderSidebar from "../components/OrderSidebar";
import { RestaurantConfig } from "@/features/restaurant/types";
import { useAppSelector } from "@/lib/hooks";
import { AdminFloatingAccess } from "@/features/layout";

interface OrderPageProps {
  restaurantConfig: RestaurantConfig;
}

export default function OrderPage({ restaurantConfig }: OrderPageProps) {
  const orderState = useAppSelector((state) => state.order);

  // Hide sidebar during payment step for better UX
  const shouldShowSidebar = useMemo(
    () => orderState.currentStep !== 4,
    [orderState.currentStep]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminFloatingAccess />
      <div className="flex flex-col lg:flex-row">
        {/* Main Order Flow */}
        <div className={shouldShowSidebar ? "flex-1 lg:w-2/3" : "flex-1"}>
          <OrderContainer restaurantConfig={restaurantConfig} />
        </div>

        {/* Order Summary Sidebar - Hidden during payment */}
        {shouldShowSidebar && (
          <div className="lg:w-1/3 lg:sticky lg:top-0 lg:h-screen">
            <OrderSidebar restaurantConfig={restaurantConfig} />
          </div>
        )}
      </div>
    </div>
  );
}
