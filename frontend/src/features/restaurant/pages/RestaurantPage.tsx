"use client";

import HeroSection from "../components/HeroSection";
import TopCategories from "../components/TopCategories";
import { HeroSlide, Category, RestaurantConfig } from "../types";

interface RestaurantPageProps {
  restaurantConfig: RestaurantConfig;
  heroSlides: HeroSlide[];
  categories: Category[];
}

export default function RestaurantPage({
  restaurantConfig,
  heroSlides,
  categories,
}: RestaurantPageProps) {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section with Carousel */}
      <HeroSection slides={heroSlides} restaurantConfig={restaurantConfig} />

      {/* Top Categories Section */}
      <TopCategories
        categories={categories}
        restaurantConfig={restaurantConfig}
      />
    </main>
  );
}
