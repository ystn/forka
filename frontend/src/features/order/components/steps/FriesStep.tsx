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

interface FriesOption {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isPopular?: boolean;
}

const friesOptions: FriesOption[] = [
  {
    id: "fries-classic",
    name: "Frites Classiques",
    description: "Nos frites dorées et croustillantes",
    price: 0,
    image: "/images/fries/classic.jpg",
    isPopular: true,
  },
  {
    id: "fries-sweet-potato",
    name: "Frites de Patates Douces",
    description: "Frites de patates douces avec un goût unique",
    price: 1.5,
    image: "/images/fries/sweet-potato.jpg",
    isPopular: true,
  },
  {
    id: "fries-curly",
    name: "Frites Bouclées",
    description: "Frites bouclées épicées et savoureuses",
    price: 1.0,
    image: "/images/fries/curly.jpg",
    isPopular: false,
  },
  {
    id: "fries-wedges",
    name: "Potatoes Wedges",
    description: "Quartiers de pommes de terre avec leur peau",
    price: 1.2,
    image: "/images/fries/wedges.jpg",
    isPopular: false,
  },
  {
    id: "fries-cheese",
    name: "Frites au Fromage",
    description: "Frites classiques avec sauce au fromage fondu",
    price: 2.0,
    image: "/images/fries/cheese.jpg",
    isPopular: true,
  },
  {
    id: "fries-loaded",
    name: "Frites Chargées",
    description: "Frites avec bacon, fromage et oignons verts",
    price: 3.5,
    image: "/images/fries/loaded.jpg",
    isPopular: false,
  },
];

export default function FriesStep() {
  const dispatch = useAppDispatch();
  const configState = useAppSelector((state) => state.config);
  const brandColors = useBrandColors();
  const [selectedFries, setSelectedFries] = useState<FriesOption | null>(null);

  // Get the current item being configured
  const currentItem = configState.currentItemBeingConfigured;

  const handleFriesSelect = (fries: FriesOption) => {
    setSelectedFries(fries);
  };

  const handleContinue = () => {
    if (currentItem && selectedFries) {
      dispatch(
        updateCurrentItem({
          menuConfig: {
            drink: currentItem.menuConfig?.drink || null,
            fries: {
              id: selectedFries.id,
              name: selectedFries.name,
              price: selectedFries.price,
            },
            drinkIncluded: currentItem.menuConfig?.drinkIncluded || false,
            friesIncluded: true,
            extraPrice:
              (currentItem.menuConfig?.extraPrice || 0) + selectedFries.price,
          },
          totalPrice: (currentItem.totalPrice || 0) + selectedFries.price,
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
            drink: currentItem.menuConfig?.drink || null,
            fries: null,
            drinkIncluded: currentItem.menuConfig?.drinkIncluded || false,
            friesIncluded: false,
            extraPrice: currentItem.menuConfig?.extraPrice || 0,
          },
        })
      );
    }
    dispatch(nextConfigStep());
  };

  const formatPrice = (price: number) =>
    price === 0 ? "Inclus" : `+${price.toFixed(2)}€`;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <StepHeader
        title="Choisissez vos frites"
        headline={
          currentItem?.isMenu
            ? "Complétez votre menu avec des frites"
            : "Ajoutez des frites à votre commande"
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
              <h3
                className="font-bold text-wrap"
                style={brandColors.primaryText}
              >
                {currentItem?.menuItem?.name}
              </h3>
              <p style={{ color: `${brandColors.primary}dd` }}>
                {currentItem?.isMenu ? "Menu complet" : "Plat seul"}
              </p>
            </div>
            <div className="text-right">
              <div className="font-bold" style={brandColors.primaryText}>
                {(
                  (currentItem?.totalPrice || 0) + (selectedFries?.price || 0)
                ).toFixed(2)}
                €
              </div>
              {selectedFries?.price && selectedFries.price > 0 && (
                <div
                  className="text-sm"
                  style={{ color: `${brandColors.primary}cc` }}
                >
                  +{selectedFries.price.toFixed(2)}€ frites
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Fries Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {friesOptions.map((fries, index) => {
          const isSelected = selectedFries?.id === fries.id;

          return (
            <motion.div
              key={fries.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                onClick={() => handleFriesSelect(fries)}
                className="w-full h-auto p-0 border-2 overflow-hidden transition-all duration-200"
                style={
                  isSelected
                    ? {
                        borderColor: brandColors.primary,
                        backgroundColor:
                          brandColors.primaryBgLight.backgroundColor,
                        boxShadow: `0 0 0 2px ${brandColors.primary}33`,
                      }
                    : {}
                }
              >
                <div className="w-full">
                  {/* Fries Image */}
                  <div className="relative h-32 bg-gray-100">
                    <div className="w-full h-full flex items-center justify-center text-6xl">
                      🍟
                    </div>
                    {fries.isPopular && (
                      <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                        Populaire
                      </div>
                    )}
                    {isSelected && (
                      <div
                        className="absolute top-2 left-2 w-6 h-6 rounded-full flex items-center justify-center"
                        style={brandColors.primaryBg}
                      >
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Fries Info */}
                  <div className="p-4 text-left">
                    <div className="flex items-center justify-between mb-2">
                      <h3
                        className="font-bold text-lg"
                        style={
                          isSelected
                            ? brandColors.primaryText
                            : { color: "#1f2937" }
                        }
                      >
                        {fries.name}
                      </h3>
                      <span
                        className="text-sm font-bold"
                        style={{
                          color:
                            fries.price === 0
                              ? brandColors.accent
                              : isSelected
                              ? `${brandColors.primary}cc`
                              : "#ea580c",
                        }}
                      >
                        {formatPrice(fries.price)}
                      </span>
                    </div>

                    <p
                      className="text-sm leading-relaxed text-wrap"
                      style={
                        isSelected
                          ? { color: `${brandColors.primary}dd` }
                          : { color: "#6b7280" }
                      }
                    >
                      {fries.description}
                    </p>
                  </div>
                </div>
              </Button>
            </motion.div>
          );
        })}
      </div>

      {/* No Fries Option */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Button
          variant="outline"
          onClick={() => setSelectedFries(null)}
          className="w-full p-4 border-2 transition-all duration-200 h-fit"
          style={
            selectedFries === null
              ? {
                  borderColor: brandColors.primary,
                  backgroundColor: brandColors.primaryBgLight.backgroundColor,
                  boxShadow: `0 0 0 2px ${brandColors.primary}33`,
                }
              : {}
          }
        >
          <div className="flex items-center justify-center space-x-3">
            <span className="text-2xl">🚫</span>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={
                  selectedFries === null
                    ? brandColors.primaryText
                    : { color: "#1f2937" }
                }
              >
                Pas de frites
              </h3>
              <p
                className="text-sm"
                style={
                  selectedFries === null
                    ? { color: `${brandColors.primary}dd` }
                    : { color: "#6b7280" }
                }
              >
                Je ne souhaite pas de frites avec ma commande
              </p>
            </div>
            {selectedFries === null && (
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={brandColors.primaryBg}
              >
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        </Button>
      </motion.div>

      {/* Continue Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky bottom-4 bg-white border-t pt-6"
      >
        <div className="flex space-x-4">
          <Button variant="outline" onClick={handleSkip} className="flex-1">
            Passer cette étape
          </Button>
          <Button
            onClick={handleContinue}
            className="flex-1 text-white"
            style={brandColors.primaryBg}
            disabled={selectedFries === undefined}
          >
            Continuer
            {selectedFries && selectedFries.price > 0 && (
              <span className="ml-2">(+{selectedFries.price.toFixed(2)}€)</span>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
