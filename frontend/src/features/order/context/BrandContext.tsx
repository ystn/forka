"use client";

import React, { createContext, useContext } from "react";
import { RestaurantConfig } from "@/features/restaurant/types";

interface BrandContextType {
  restaurantConfig: RestaurantConfig;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

interface BrandProviderProps {
  children: React.ReactNode;
  restaurantConfig: RestaurantConfig;
}

export function BrandProvider({
  children,
  restaurantConfig,
}: BrandProviderProps) {
  return (
    <BrandContext.Provider value={{ restaurantConfig }}>
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand() {
  const context = useContext(BrandContext);
  if (context === undefined) {
    throw new Error("useBrand must be used within a BrandProvider");
  }
  return context;
}

// Custom hook to get brand colors with fallbacks
export function useBrandColors() {
  const { restaurantConfig } = useBrand();

  return {
    primary: restaurantConfig.primaryColor || "#00a2d3",
    accent: restaurantConfig.accentColor || "#c5216a",
    // Style objects for inline usage
    primaryBg: { backgroundColor: restaurantConfig.primaryColor },
    primaryText: { color: restaurantConfig.primaryColor },
    primaryBorder: { borderColor: restaurantConfig.primaryColor },
    accentBg: { backgroundColor: restaurantConfig.accentColor },
    accentText: { color: restaurantConfig.accentColor },
    accentBorder: { borderColor: restaurantConfig.accentColor },
    // Light variants for backgrounds
    primaryBgLight: { backgroundColor: `${restaurantConfig.primaryColor}20` }, // 20% opacity
    accentBgLight: { backgroundColor: `${restaurantConfig.accentColor}20` },
  };
}
