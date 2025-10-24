"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { previousConfigStep, exitItemConfig } from "../../slices/configSlice";
import { addToCart } from "../../slices/orderSlice";
import { CrossSellItem, CartItem } from "../../types";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

const crossSellItems: CrossSellItem[] = [
  {
    id: "wings-6",
    name: "6 Ailes de Poulet",
    description: "Ailes de poulet épicées avec sauce barbecue",
    price: 4.5,
    image: "/images/cross-sell/chicken-wings-6.jpg",
    category: "chicken-wings",
  },
  {
    id: "nuggets-8",
    name: "8 Nuggets",
    description: "Nuggets de poulet croustillants",
    price: 3.9,
    image: "/images/cross-sell/nuggets-8.jpg",
    category: "nuggets",
  },
  {
    id: "onion-rings",
    name: "Rondelles d'Oignon",
    description: "Rondelles d'oignon panées et dorées",
    price: 2.5,
    image: "/images/cross-sell/onion-rings.jpg",
    category: "side",
  },
  {
    id: "mozzarella-sticks",
    name: "Sticks de Mozzarella",
    description: "Bâtonnets de mozzarella panés",
    price: 3.2,
    image: "/images/cross-sell/mozzarella-sticks.jpg",
    category: "starter",
  },
  {
    id: "potato-wedges",
    name: "Potatoes Wedges",
    description: "Quartiers de pommes de terre épicés",
    price: 2.8,
    image: "/images/cross-sell/potato-wedges.jpg",
    category: "side",
  },
  {
    id: "chocolate-cookie",
    name: "Cookie Chocolat",
    description: "Cookie aux pépites de chocolat fait maison",
    price: 1.9,
    image: "/images/cross-sell/chocolate-cookie.jpg",
    category: "dessert",
  },
  {
    id: "brownie",
    name: "Brownie",
    description: "Brownie au chocolat fondant",
    price: 2.5,
    image: "/images/cross-sell/brownie.jpg",
    category: "dessert",
  },
  {
    id: "cheese-bites",
    name: "Bouchées au Fromage",
    description: "Petites bouchées croustillantes au fromage",
    price: 2.9,
    image: "/images/cross-sell/cheese-bites.jpg",
    category: "snack",
  },
];

export default function CrossSellStep() {
  const dispatch = useAppDispatch();
  const configState = useAppSelector((state) => state.config);
  const brandColors = useBrandColors();
  const [selectedItems, setSelectedItems] = useState<CrossSellItem[]>([]);

  // Get the current item being configured
  const currentItem = configState.currentItemBeingConfigured;

  const handleItemToggle = (item: CrossSellItem) => {
    setSelectedItems((prev) => {
      const isSelected = prev.some(
        (selectedItem) => selectedItem.id === item.id
      );
      if (isSelected) {
        return prev.filter((selectedItem) => selectedItem.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const calculateTotalExtra = () => {
    return selectedItems.reduce((total, item) => total + item.price, 0);
  };

  const handleContinue = () => {
    if (currentItem) {
      const extraCost = calculateTotalExtra();
      const finalItem = {
        ...currentItem,
        crossSellItems: selectedItems,
        totalPrice: (currentItem.totalPrice || 0) + extraCost,
      };

      // Add the configured item to cart
      dispatch(addToCart(finalItem as CartItem));

      // Exit configuration mode and return to main flow
      dispatch(exitItemConfig());
    }
  };

  const handleSkip = () => {
    if (currentItem) {
      const finalItem = {
        ...currentItem,
        crossSellItems: [],
      };

      // Add the configured item to cart without cross-sell items
      dispatch(addToCart(finalItem as CartItem));

      // Exit configuration mode and return to main flow
      dispatch(exitItemConfig());
    }
  };

  const formatPrice = (price: number) => `+${price.toFixed(2)}€`;

  const getItemsByCategory = (category: string) => {
    return crossSellItems.filter((item) => item.category === category);
  };

  const categoryTitles = {
    "chicken-wings": "Ailes de Poulet",
    nuggets: "Nuggets",
    starter: "Entrées",
    side: "Accompagnements",
    snack: "En-cas",
    dessert: "Desserts",
  };
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <StepHeader
        title="Suggestions pour vous"
        headline="Ajoutez des extras pour compléter votre repas"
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
                {selectedItems.length > 0
                  ? `${selectedItems.length} extra${
                      selectedItems.length > 1 ? "s" : ""
                    } sélectionné${selectedItems.length > 1 ? "s" : ""}`
                  : "Aucun extra sélectionné"}
              </p>
            </div>
            <div className="text-right">
              <div className="font-bold" style={brandColors.primaryText}>
                {(
                  (currentItem?.totalPrice || 0) + calculateTotalExtra()
                ).toFixed(2)}
                €
              </div>
              {calculateTotalExtra() > 0 && (
                <div
                  className="text-sm"
                  style={{ color: `${brandColors.primary}cc` }}
                >
                  +{calculateTotalExtra().toFixed(2)}€ extras
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Cross-sell Categories */}
      <div className="space-y-8">
        {Object.entries(categoryTitles).map(([category, title]) => {
          const categoryItems = getItemsByCategory(category);
          if (categoryItems.length === 0) return null;

          return (
            <div key={category}>
              <h2 className="text-xl font-bold text-gray-900 mb-4">{title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryItems.map((item) => {
                  const isSelected = selectedItems.some(
                    (selected) => selected.id === item.id
                  );

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative cursor-pointer border-2 rounded-lg p-4 transition-all"
                      style={
                        isSelected
                          ? {
                              borderColor: brandColors.primary,
                              backgroundColor:
                                brandColors.primaryBgLight.backgroundColor,
                            }
                          : {}
                      }
                      onClick={() => handleItemToggle(item)}
                    >
                      {isSelected && (
                        <div className="absolute top-2 right-2">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center"
                            style={brandColors.primaryBg}
                          >
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      )}

                      <div className="text-center">
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {item.name}
                        </h4>
                        <p className="text-sm text-gray-600 mb-3">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                            {formatPrice(item.price)}
                          </div>
                          <Button
                            variant={isSelected ? "default" : "outline"}
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleItemToggle(item);
                            }}
                          >
                            {isSelected ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Items Summary */}
      {selectedItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-4 rounded-lg"
          style={brandColors.accentBgLight}
        >
          <h3 className="font-semibold mb-3" style={brandColors.accentText}>
            Extras sélectionnés ({selectedItems.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedItems.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm"
                style={{
                  backgroundColor: `${brandColors.accent}30`,
                  color: `${brandColors.accent}dd`,
                }}
              >
                {item.name} (+{item.price.toFixed(2)}€)
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-12 sticky bottom-6 bg-white border border-gray-200 rounded-lg p-6 shadow-lg"
      >
        <div className="flex space-x-4">
          <Button variant="outline" onClick={handleSkip} className="flex-1">
            Passer cette étape
          </Button>
          <Button
            onClick={handleContinue}
            className="flex-1 text-white"
            style={brandColors.primaryBg}
          >
            Continuer
            {calculateTotalExtra() > 0 && (
              <span className="ml-2">
                (+{calculateTotalExtra().toFixed(2)}€)
              </span>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
