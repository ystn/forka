import Image from "next/image";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";
import { Sauce } from "../../types";
import {
  previousConfigStep,
  nextConfigStep,
  updateCurrentItem,
} from "../../slices/configSlice";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

const availableSauces: Sauce[] = [
  {
    id: "sauce-1",
    name: "Mayonnaise",
    description: "Mayonnaise maison crémeuse",
    price: 0,
    image: "/images/sauces/sauce-mayonaise.png",
    category: "classic",
    isPopular: true,
    isSpicy: false,
  },
  {
    id: "sauce-2",
    name: "Ketchup",
    description: "Ketchup artisanal",
    price: 0,
    image: "/images/sauces/ketchup-sauce.png",
    category: "classic",
    isPopular: true,
    isSpicy: false,
  },
  {
    id: "sauce-3",
    name: "Harissa",
    description: "Sauce pimentée traditionnelle",
    price: 0,
    image: "/images/sauces/harrissa-sauce.png",
    category: "spicy",
    isPopular: true,
    isSpicy: true,
  },
  {
    id: "sauce-4",
    name: "Sauce Algérienne",
    description: "Mélange épicé aux saveurs orientales",
    price: 0.3,
    image: "/images/sauces/algerian-sauce.png",
    category: "signature",
    isPopular: false,
    isSpicy: true,
  },
  {
    id: "sauce-5",
    name: "Samurai",
    description: "Sauce épicée japonaise",
    price: 0.5,
    image: "/images/sauces/samurai.png",
    category: "signature",
    isPopular: true,
    isSpicy: true,
  },
];

export default function SaucesStep() {
  const dispatch = useAppDispatch();
  const configState = useAppSelector((state) => state.config);
  const brandColors = useBrandColors();
  const [selectedSauces, setSelectedSauces] = useState<Sauce[]>([]);

  // Get the current item being configured
  const currentItem = configState.currentItem;
  const includedSauces = currentItem?.menuItem.includedSauces || 0;

  const handleSauceToggle = (sauce: Sauce) => {
    setSelectedSauces((prev) => {
      const isSelected = prev.some((s) => s.id === sauce.id);
      if (isSelected) {
        return prev.filter((s) => s.id !== sauce.id);
      } else {
        return [...prev, sauce];
      }
    });
  };

  const calculateExtraCost = () => {
    let extraCost = 0;
    selectedSauces.forEach((sauce, index) => {
      if (index >= includedSauces && sauce.price > 0) {
        extraCost += sauce.price;
      }
    });
    return extraCost;
  };

  const handleContinue = () => {
    if (currentItem) {
      const extraCost = calculateExtraCost();
      const updatedItem = {
        ...currentItem,
        selectedSauces,
        totalPrice: currentItem.totalPrice + extraCost,
      };
      dispatch(updateCurrentItem(updatedItem));
    }
    dispatch(nextConfigStep());
  };

  const formatPrice = (price: number) =>
    price > 0 ? `+${price.toFixed(2)}€` : "Gratuit";

  const getSaucesByCategory = (category: string) => {
    return availableSauces.filter((sauce) => sauce.category === category);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <StepHeader
        title="Choisissez vos sauces"
        headline={
          includedSauces > 0
            ? `${includedSauces} sauce${includedSauces > 1 ? "s" : ""} incluse${
                includedSauces > 1 ? "s" : ""
              }`
            : "Personnalisez votre plat avec nos sauces"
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
                {currentItem.menuItem.name}
              </h3>
              <p style={{ color: `${brandColors.primary}dd` }}>
                {currentItem.isMenu ? "Menu complet" : "Plat seul"}
              </p>
            </div>
            <div className="text-right">
              <div className="font-bold" style={brandColors.primaryText}>
                {(currentItem.totalPrice + calculateExtraCost()).toFixed(2)}€
              </div>
              {calculateExtraCost() > 0 && (
                <div
                  className="text-sm"
                  style={{ color: `${brandColors.primary}cc` }}
                >
                  +{calculateExtraCost().toFixed(2)}€ sauces
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Popular Sauces */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
          <span>🔥</span>
          <span>Sauces populaires</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {availableSauces
            .filter((sauce) => sauce.isPopular)
            .map((sauce, index) => {
              const isSelected = selectedSauces.some((s) => s.id === sauce.id);
              const sauceIndex = selectedSauces.findIndex(
                (s) => s.id === sauce.id
              );
              const isFree = sauceIndex < includedSauces || sauce.price === 0;

              return (
                <motion.div
                  key={sauce.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="outline"
                    onClick={() => handleSauceToggle(sauce)}
                    className="w-full h-auto p-4 border-2 transition-all duration-200 border-gray-200 hover:border-gray-300"
                    style={
                      isSelected
                        ? {
                            borderColor: brandColors.primary,
                            backgroundColor:
                              brandColors.primaryBgLight.backgroundColor,
                            boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)`,
                          }
                        : {}
                    }
                  >
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 mx-auto flex items-center justify-center relative">
                        <Image
                          src={
                            sauce.image || "/images/sauces/default-sauce.png"
                          }
                          alt={sauce.name}
                          width={1000}
                          height={1000}
                          className="w-16 h-16 object-cover rounded-full"
                        />
                        {isSelected && (
                          <div
                            className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                            style={brandColors.primaryBg}
                          >
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                        {sauce.isSpicy && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">🌶️</span>
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm">
                          {sauce.name}
                        </h3>
                        <p className="text-xs text-gray-600 mt-1">
                          {sauce.description}
                        </p>
                        <div
                          className="text-xs font-medium mt-1"
                          style={{
                            color: isFree ? brandColors.accent : "#ea580c",
                          }}
                        >
                          {isFree ? "Gratuit" : formatPrice(sauce.price)}
                        </div>
                      </div>
                    </div>
                  </Button>
                </motion.div>
              );
            })}
        </div>
      </div>

      {/* All Sauces by Category */}
      <div className="space-y-8">
        {["classic", "signature", "spicy"].map((category) => {
          const categoryName = {
            classic: "Sauces Classiques",
            signature: "Sauces Signature",
            spicy: "Sauces Épicées",
          }[category];

          const sauces = getSaucesByCategory(category);

          return (
            <div key={category}>
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                {categoryName}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {sauces.map((sauce, index) => {
                  const isSelected = selectedSauces.some(
                    (s) => s.id === sauce.id
                  );
                  const sauceIndex = selectedSauces.findIndex(
                    (s) => s.id === sauce.id
                  );
                  const isFree =
                    sauceIndex < includedSauces || sauce.price === 0;

                  return (
                    <motion.div
                      key={sauce.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.02 }}
                    >
                      <Button
                        variant="outline"
                        onClick={() => handleSauceToggle(sauce)}
                        className="w-full h-auto p-3 border-2 transition-all duration-200 border-gray-200 hover:border-gray-300"
                        style={
                          isSelected
                            ? {
                                borderColor: brandColors.primary,
                                backgroundColor:
                                  brandColors.primaryBgLight.backgroundColor,
                              }
                            : {}
                        }
                      >
                        <div className="text-center space-y-2">
                          <div className="relative w-16 h-16 mx-auto">
                            <Image
                              src={
                                sauce.image ||
                                "/images/sauces/default-sauce.png"
                              }
                              alt={sauce.name}
                              width={1000}
                              height={1000}
                              className="w-16 h-16 object-cover rounded-full mx-auto"
                            />
                            {isSelected && (
                              <div
                                className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                                style={brandColors.primaryBg}
                              >
                                <Check className="w-3 h-3 text-white" />
                              </div>
                            )}
                            {sauce.isSpicy && (
                              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">🌶️</span>
                              </div>
                            )}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900 text-xs">
                              {sauce.name}
                            </h4>
                            <div
                              className="text-xs font-medium"
                              style={{
                                color: isFree ? brandColors.accent : "#ea580c",
                              }}
                            >
                              {isFree ? "Gratuit" : formatPrice(sauce.price)}
                            </div>
                          </div>
                        </div>
                      </Button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary and Continue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-12 sticky bottom-4 bg-white border-t pt-6"
      >
        {selectedSauces.length > 0 && (
          <div className="mb-4 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">
              Sauces sélectionnées ({selectedSauces.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedSauces.map((sauce, index) => {
                const isFree = index < includedSauces || sauce.price === 0;
                return (
                  <span
                    key={sauce.id}
                    className="px-3 py-1 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: isFree
                        ? brandColors.accentBgLight.backgroundColor
                        : "#fed7aa",
                      color: isFree ? brandColors.accentText.color : "#ea580c",
                    }}
                  >
                    {sauce.name} {!isFree && `(${formatPrice(sauce.price)})`}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex space-x-4">
          <Button
            variant="outline"
            onClick={() => setSelectedSauces([])}
            className="flex-1"
            disabled={selectedSauces.length === 0}
          >
            Aucune sauce
          </Button>
          <Button
            onClick={handleContinue}
            className="flex-1 text-white"
            style={brandColors.primaryBg}
          >
            Continuer
            {calculateExtraCost() > 0 && (
              <span className="ml-2">
                (+{calculateExtraCost().toFixed(2)}€)
              </span>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
