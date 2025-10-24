"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";
import {
  previousConfigStep,
  nextConfigStep,
  updateCurrentItem,
} from "../../slices/configSlice";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

interface DrinkOption {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isPopular?: boolean;
  category: "soft" | "juice" | "hot" | "water";
}

const drinkOptions: DrinkOption[] = [
  {
    id: "drink-cola",
    name: "Coca-Cola",
    description: "Boisson gazeuse rafraîchissante",
    price: 0,
    image: "/images/drinks/cola.jpg",
    isPopular: true,
    category: "soft",
  },
  {
    id: "drink-sprite",
    name: "Sprite",
    description: "Boisson gazeuse citron-lime",
    price: 0,
    image: "/images/drinks/sprite.jpg",
    isPopular: true,
    category: "soft",
  },
  {
    id: "drink-orange",
    name: "Jus d'Orange",
    description: "Jus d'orange frais 100% pur",
    price: 0.5,
    image: "/images/drinks/orange-juice.jpg",
    isPopular: false,
    category: "juice",
  },
  {
    id: "drink-water",
    name: "Eau Minérale",
    description: "Eau minérale naturelle",
    price: 0,
    image: "/images/drinks/water.jpg",
    isPopular: false,
    category: "water",
  },
  {
    id: "drink-coffee",
    name: "Café",
    description: "Café expresso italien",
    price: 1.0,
    image: "/images/drinks/coffee.jpg",
    isPopular: false,
    category: "hot",
  },
];

export default function DrinksStep() {
  const dispatch = useAppDispatch();
  const configState = useAppSelector((state) => state.config);
  const brandColors = useBrandColors();
  const [selectedDrink, setSelectedDrink] = useState<DrinkOption | null>(null);

  // Get the current item being configured
  const currentItem = configState.currentItemBeingConfigured;

  const handleDrinkSelect = (drink: DrinkOption) => {
    setSelectedDrink(drink);
  };

  const handleContinue = () => {
    if (currentItem && selectedDrink) {
      dispatch(
        updateCurrentItem({
          menuConfig: {
            fries: currentItem.menuConfig?.fries || null,
            drink: {
              id: selectedDrink.id,
              name: selectedDrink.name,
              price: selectedDrink.price,
              size: "medium" as const,
              category:
                selectedDrink.category === "soft"
                  ? "soft-drink"
                  : selectedDrink.category === "juice"
                  ? "juice"
                  : selectedDrink.category === "hot"
                  ? "hot-drink"
                  : "water",
            },
            friesIncluded: currentItem.menuConfig?.friesIncluded || false,
            drinkIncluded: true,
            extraPrice:
              (currentItem.menuConfig?.extraPrice || 0) + selectedDrink.price,
          },
          totalPrice: (currentItem.totalPrice || 0) + selectedDrink.price,
        })
      );
    }
    dispatch(nextConfigStep());
  };

  const handleSkip = () => {
    if (currentItem) {
      dispatch(
        updateCurrentItem({
          menuConfig: {
            fries: currentItem.menuConfig?.fries || null,
            drink: null,
            friesIncluded: currentItem.menuConfig?.friesIncluded || false,
            drinkIncluded: false,
            extraPrice: currentItem.menuConfig?.extraPrice || 0,
          },
        })
      );
    }
    dispatch(nextConfigStep());
  };

  const formatPrice = (price: number) =>
    price === 0 ? "Inclus" : `+${price.toFixed(2)}€`;

  const getDrinksByCategory = (category: string) => {
    return drinkOptions.filter((drink) => drink.category === category);
  };
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <StepHeader
        title="Choisissez votre boisson"
        headline={
          currentItem?.isMenu
            ? "Complétez votre menu avec une boisson"
            : "Ajoutez une boisson à votre commande"
        }
        onReturn={() => dispatch(previousConfigStep())}
      />

      {/* Current Item Display */}
      {currentItem && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 rounded-lg"
          style={brandColors.primaryBgLight}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold" style={brandColors.primaryText}>
                {currentItem?.menuItem?.name}
              </h3>
              <p style={{ color: `${brandColors.primary}dd` }}>
                {currentItem?.isMenu ? "Menu complet" : "Plat seul"}
              </p>
            </div>
            <div className="text-right">
              <div className="font-bold" style={brandColors.primaryText}>
                {(
                  (currentItem?.totalPrice || 0) + (selectedDrink?.price || 0)
                ).toFixed(2)}
                €
              </div>
              {selectedDrink?.price && selectedDrink.price > 0 && (
                <div className="text-sm" style={{ color: brandColors.primary }}>
                  +{selectedDrink.price.toFixed(2)}€ boisson
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Drink Categories */}
      <div className="space-y-8">
        {/* Soft Drinks */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Boissons gazeuses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getDrinksByCategory("soft").map((drink) => (
              <motion.div
                key={drink.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative cursor-pointer border-2 rounded-lg p-4 transition-all
                  ${
                    selectedDrink?.id === drink.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }
                `}
                onClick={() => handleDrinkSelect(drink)}
              >
                {selectedDrink?.id === drink.id && (
                  <div className="absolute top-2 right-2">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}

                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {drink.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    {drink.description}
                  </p>
                  <div
                    className={`
                    inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                    ${
                      drink.price === 0
                        ? "bg-green-100 text-green-800"
                        : "bg-orange-100 text-orange-800"
                    }
                  `}
                  >
                    {formatPrice(drink.price)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Juices */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Jus de fruits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getDrinksByCategory("juice").map((drink) => (
              <motion.div
                key={drink.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative cursor-pointer border-2 rounded-lg p-4 transition-all
                  ${
                    selectedDrink?.id === drink.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }
                `}
                onClick={() => handleDrinkSelect(drink)}
              >
                {selectedDrink?.id === drink.id && (
                  <div className="absolute top-2 right-2">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}

                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {drink.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    {drink.description}
                  </p>
                  <div
                    className={`
                    inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                    ${
                      drink.price === 0
                        ? "bg-green-100 text-green-800"
                        : "bg-orange-100 text-orange-800"
                    }
                  `}
                  >
                    {formatPrice(drink.price)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Water & Hot Drinks */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Eau & Boissons chaudes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              ...getDrinksByCategory("water"),
              ...getDrinksByCategory("hot"),
            ].map((drink) => (
              <motion.div
                key={drink.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative cursor-pointer border-2 rounded-lg p-4 transition-all
                  ${
                    selectedDrink?.id === drink.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }
                `}
                onClick={() => handleDrinkSelect(drink)}
              >
                {selectedDrink?.id === drink.id && (
                  <div className="absolute top-2 right-2">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}

                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {drink.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    {drink.description}
                  </p>
                  <div
                    className={`
                    inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                    ${
                      drink.price === 0
                        ? "bg-green-100 text-green-800"
                        : "bg-orange-100 text-orange-800"
                    }
                  `}
                  >
                    {formatPrice(drink.price)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-12 sticky bottom-6 bg-white border border-gray-200 rounded-lg p-6 shadow-lg"
      >
        <div className="flex space-x-4">
          <Button variant="outline" onClick={handleSkip} className="flex-1">
            Aucune boisson
          </Button>
          <Button
            onClick={handleContinue}
            className="flex-1 text-white"
            disabled={!selectedDrink}
            style={brandColors.primaryBg}
          >
            Continuer
            {selectedDrink && selectedDrink.price > 0 && (
              <span className="ml-2">(+{selectedDrink.price.toFixed(2)}€)</span>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
