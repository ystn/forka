"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Clock, Star } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { MenuItem } from "../../types";
import { previousStep, nextStep, setCategory } from "../../slices/orderSlice";
import { startItemConfig } from "../../slices/configSlice";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

const categories = [
  {
    id: "burgers",
    name: "Burgers",
    description: "Burgers gourmets avec des ingrédients frais",
    image: "/images/majestic/burger-classic/menu-chicken-burger.jpeg",
    itemCount: 12,
  },
  {
    id: "sandwiches",
    name: "Sandwichs",
    description: "Sandwichs savoureux et copieux",
    image: "/images/majestic/sandwich/menu-american-bomb.jpeg",
    itemCount: 18,
  },
  {
    id: "baguettes",
    name: "Baguettes",
    description: "Baguettes traditionnelles garnies",
    image: "/images/majestic/baguette/baguette-bavette-epicee.jpeg",
    itemCount: 8,
  },
  {
    id: "gratins",
    name: "Gratins",
    description: "Gratins crémeux et fondants",
    image: "/images/majestic/creamy-gratin-club/boursin-bomb-gratin.jpeg",
    itemCount: 7,
  },
  {
    id: "world-flavors",
    name: "Saveurs du Monde",
    description: "Plats inspirés des cuisines du monde",
    image: "/images/majestic/saveurs-du-monde/pates-italiennes.jpeg",
    itemCount: 6,
  },
];

// Sample menu items for demonstration
const sampleMenuItems: { [key: string]: MenuItem[] } = {
  burgers: [
    {
      id: "burger-1",
      name: "Le Chevre Miel Lover",
      description: "Burger avec fromage de chèvre, miel et roquette",
      price: 12.5,
      image: "/images/majestic/burgers-maison/le-chevre-miel-lover.jpeg",
      category: "burgers",
      isAvailable: true,
      preparationTime: 15,
      allergens: ["gluten", "dairy"],
      removableIngredients: [
        { id: "cheese", name: "Fromage de chèvre", canRemove: true },
        { id: "honey", name: "Miel", canRemove: true },
        { id: "arugula", name: "Roquette", canRemove: true },
      ],
      canBeMenu: true,
      menuPrice: 16.5,
      includedSauces: 2,
    },
    {
      id: "burger-2",
      name: "Le Frenchie Fondant",
      description: "Burger français avec camembert et confit d'oignons",
      price: 13.9,
      image: "/images/majestic/burgers-maison/le-frenchie-fondant.jpeg",
      category: "burgers",
      isAvailable: true,
      preparationTime: 18,
      allergens: ["gluten", "dairy"],
      removableIngredients: [
        { id: "camembert", name: "Camembert", canRemove: true },
        { id: "onions", name: "Confit d'oignons", canRemove: true },
      ],
      canBeMenu: true,
      menuPrice: 17.9,
      includedSauces: 2,
    },
    {
      id: "burger-3",
      name: "The Big BBQ",
      description: "Burger XXL avec sauce BBQ maison",
      price: 15.9,
      image: "/images/majestic/burgers-maison/the-big-bbq.jpeg",
      category: "burgers",
      isAvailable: true,
      preparationTime: 20,
      allergens: ["gluten"],
      removableIngredients: [
        { id: "bbq-sauce", name: "Sauce BBQ", canRemove: true },
        { id: "bacon", name: "Bacon", canRemove: true },
      ],
      canBeMenu: true,
      menuPrice: 19.9,
      includedSauces: 1,
    },
  ],
  sandwiches: [
    {
      id: "sandwich-1",
      name: "American Bomb",
      description: "Sandwich américain généreux",
      price: 9.5,
      image: "/images/majestic/sandwich/menu-american-bomb.jpeg",
      category: "sandwiches",
      isAvailable: true,
      preparationTime: 12,
      allergens: ["gluten"],
      removableIngredients: [
        { id: "lettuce", name: "Salade", canRemove: true },
        { id: "tomato", name: "Tomate", canRemove: true },
      ],
      canBeMenu: true,
      menuPrice: 13.5,
      includedSauces: 2,
    },
    {
      id: "sandwich-2",
      name: "Kebab Street",
      description: "Sandwich kebab authentique",
      price: 8.9,
      image: "/images/majestic/sandwich/menu-kebab-street.jpeg",
      category: "sandwiches",
      isAvailable: true,
      preparationTime: 10,
      allergens: ["gluten"],
      removableIngredients: [
        { id: "onions", name: "Oignons", canRemove: true },
        { id: "sauce", name: "Sauce blanche", canRemove: true },
      ],
      canBeMenu: true,
      menuPrice: 12.9,
      includedSauces: 2,
    },
  ],
  // Add more categories as needed
};

export default function CategoryStep() {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.order.cart);
  const brandColors = useBrandColors();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"categories" | "items">(
    "categories"
  );

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    dispatch(setCategory(categoryId));
    setViewMode("items");
  };

  const handleBackToCategories = () => {
    setViewMode("categories");
    setSelectedCategory(null);
  };

  const handleItemSelect = (item: MenuItem) => {
    // Create a partial cart item to start configuration
    const partialCartItem = {
      id: `temp-${Date.now()}`,
      menuItem: item,
      quantity: 1,
      isMenu: false, // Will be set in MenuTypeStep
      selectedSauces: [],
      removedIngredients: [],
      crossSellItems: [],
      totalPrice: item.price,
    };

    // Start item configuration mode
    dispatch(startItemConfig(partialCartItem));
  };

  const currentCategoryItems = selectedCategory
    ? sampleMenuItems[selectedCategory] || []
    : [];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <StepHeader
        title={
          viewMode === "categories"
            ? "Choisissez votre catégorie"
            : `${categories.find((c) => c.id === selectedCategory)?.name}`
        }
        headline={
          viewMode === "categories"
            ? "Découvrez nos spécialités par catégorie"
            : "Sélectionnez votre plat favori"
        }
        returnText={viewMode === "categories" ? "Retour" : "Catégories"}
        onReturn={
          viewMode === "categories"
            ? () => dispatch(previousStep())
            : handleBackToCategories
        }
      />

      <div></div>

      {/* Categories View */}
      {viewMode === "categories" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                onClick={() => handleCategorySelect(category.id)}
                className="w-full h-auto p-0 border-2 border-gray-200 transition-all duration-200 bg-white"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = brandColors.primary;
                  e.currentTarget.style.backgroundColor =
                    brandColors.primaryBgLight.backgroundColor;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.backgroundColor = "white";
                }}
              >
                <div className="w-full">
                  <div className="relative h-48 w-full">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                    <div
                      className="absolute top-2 right-2 text-white px-2 py-1 rounded-full text-xs font-medium"
                      style={brandColors.primaryBg}
                    >
                      {category.itemCount} plats
                    </div>
                  </div>
                  <div className="p-4 text-left">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Items View */}
      {viewMode === "items" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentCategoryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                onClick={() => handleItemSelect(item)}
                className="w-full h-auto p-0 border-2 border-gray-200 transition-all duration-200 bg-white"
                disabled={!item.isAvailable}
                onMouseEnter={(e) => {
                  if (item.isAvailable) {
                    e.currentTarget.style.borderColor = brandColors.primary;
                    e.currentTarget.style.backgroundColor =
                      brandColors.primaryBgLight.backgroundColor;
                  }
                }}
                onMouseLeave={(e) => {
                  if (item.isAvailable) {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.backgroundColor = "white";
                  }
                }}
              >
                <div className="w-full">
                  <div className="relative h-48 w-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                    {!item.isAvailable && (
                      <div className="absolute inset-0 bg-gray-900/50 rounded-t-lg flex items-center justify-center">
                        <span className="text-white font-medium">
                          Indisponible
                        </span>
                      </div>
                    )}
                    <div
                      className="absolute top-2 right-2 text-white px-2 py-1 rounded-full text-xs font-medium"
                      style={brandColors.accentBg}
                    >
                      {item.price.toFixed(2)}€
                    </div>
                  </div>
                  <div className="p-4 text-left space-y-2">
                    <h3 className="font-bold text-lg text-gray-900">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{item.preparationTime} min</span>
                      </div>
                      {item.canBeMenu && (
                        <div className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
                          Menu disponible
                        </div>
                      )}
                    </div>
                    {item.allergens.length > 0 && (
                      <div className="text-xs text-gray-500">
                        Allergènes: {item.allergens.join(", ")}
                      </div>
                    )}
                  </div>
                </div>
              </Button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Empty state for items */}
      {viewMode === "items" && currentCategoryItems.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-gray-400 mb-4">
            <Star className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Bientôt disponible
          </h3>
          <p className="text-gray-600">
            Les plats de cette catégorie arrivent prochainement !
          </p>
        </motion.div>
      )}

      {/* Continue to cart button (only shown when in categories view) */}
      {viewMode === "categories" && cart.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 sticky bottom-4 bg-white border-t pt-6"
        >
          <Button
            onClick={() => dispatch(nextStep())}
            className="w-full h-12 text-white"
            style={brandColors.primaryBg}
          >
            Voir mon panier ({cart.length} article
            {cart.length > 1 ? "s" : ""})
          </Button>
        </motion.div>
      )}
    </div>
  );
}
