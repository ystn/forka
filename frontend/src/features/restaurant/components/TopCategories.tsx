"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Category, RestaurantConfig } from "../types";

interface TopCategoriesProps {
  categories: Category[];
  restaurantConfig: RestaurantConfig;
}

export default function TopCategories({
  categories,
  restaurantConfig,
}: TopCategoriesProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Nos{" "}
            <span style={{ color: restaurantConfig.primaryColor }}>
              Spécialités
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez nos délicieuses créations qui font la renommée de{" "}
            {restaurantConfig.name}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              onMouseEnter={() => setHoveredCategory(category.id)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Category Image */}
              <div className="relative h-48 md:h-56 lg:h-64 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className={`object-cover transition-transform duration-700 ${
                    hoveredCategory === category.id ? "scale-110" : "scale-100"
                  }`}
                />

                {/* Overlay with gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Item Count Badge */}
                <div
                  className="absolute top-4 right-4 text-white px-3 py-1 rounded-full text-sm font-semibold"
                  style={{ backgroundColor: restaurantConfig.accentColor }}
                >
                  {category.itemCount} items
                </div>
              </div>

              {/* Category Content */}
              <div className="p-6">
                <h3
                  className="text-xl md:text-2xl font-bold text-gray-900 mb-2 transition-colors duration-300"
                  style={{
                    color:
                      hoveredCategory === category.id
                        ? restaurantConfig.primaryColor
                        : "",
                  }}
                >
                  {category.name}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {category.description}
                </p>

                {/* Call to Action */}
                <div className="flex items-center justify-between">
                  <span
                    className="font-semibold transition-colors duration-300"
                    style={{
                      color:
                        hoveredCategory === category.id
                          ? restaurantConfig.accentColor
                          : restaurantConfig.primaryColor,
                    }}
                  >
                    Découvrir →
                  </span>

                  {/* Animated Arrow */}
                  <div
                    className={`transform transition-transform duration-300 ${
                      hoveredCategory === category.id
                        ? "translate-x-2"
                        : "translate-x-0"
                    }`}
                  >
                    <svg
                      className="w-5 h-5 transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      style={{
                        color:
                          hoveredCategory === category.id
                            ? restaurantConfig.accentColor
                            : restaurantConfig.primaryColor,
                      }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Animated Bottom Border */}
              <div
                className={`absolute bottom-0 left-0 h-1 transition-all duration-500 ${
                  hoveredCategory === category.id ? "w-full" : "w-0"
                }`}
                style={{
                  background: `linear-gradient(to right, ${restaurantConfig.primaryColor}, ${restaurantConfig.accentColor})`,
                }}
              />
            </Link>
          ))}
        </div>

        {/* Additional CTA Section */}
        <div className="text-center mt-12 md:mt-16">
          <p className="text-gray-600 mb-6">
            Envie de découvrir toute notre carte ?
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center justify-center px-8 py-3 text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            style={{
              background: `linear-gradient(to right, ${restaurantConfig.primaryColor}, ${restaurantConfig.accentColor})`,
            }}
          >
            Voir le menu complet
          </Link>
        </div>
      </div>

      {/* Decorative Elements */}
      <div
        className="absolute top-20 right-10 w-20 h-20 rounded-full blur-xl animate-pulse opacity-10"
        style={{ backgroundColor: restaurantConfig.primaryColor }}
      />
      <div
        className="absolute bottom-20 left-10 w-32 h-32 rounded-full blur-xl animate-pulse delay-1000 opacity-10"
        style={{ backgroundColor: restaurantConfig.accentColor }}
      />
    </section>
  );
}
