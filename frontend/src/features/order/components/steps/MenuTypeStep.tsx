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
  exitItemConfig,
} from "../../slices/configSlice";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

export default function MenuTypeStep() {
  const dispatch = useAppDispatch();
  const currentItem = useAppSelector(
    (state) => state.config.currentItemBeingConfigured
  );
  const brandColors = useBrandColors();
  const [selectedType, setSelectedType] = useState<"single" | "menu" | null>(
    null
  );

  const handleTypeSelect = (type: "single" | "menu") => {
    setSelectedType(type);
  };

  const handleContinue = () => {
    if (!currentItem?.menuItem || !selectedType) return;

    const isMenu = selectedType === "menu";
    const price = isMenu
      ? currentItem.menuItem.menuPrice || currentItem.menuItem.price
      : currentItem.menuItem.price;

    const updatedItem = {
      ...currentItem,
      isMenu,
      totalPrice: price,
    };

    dispatch(updateCurrentItem(updatedItem));
    dispatch(nextConfigStep());
  };

  const formatPrice = (price: number) => `${price.toFixed(2)}€`;

  if (!currentItem) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-500">Aucun article sélectionné</p>
        <Button
          onClick={() => dispatch(previousConfigStep())}
          variant="outline"
          className="mt-4"
        >
          Retour
        </Button>
      </div>
    );
  }

  const menuPrice =
    currentItem?.menuItem?.menuPrice || currentItem?.menuItem?.price || 0;
  const savings = currentItem?.menuItem?.canBeMenu
    ? currentItem.menuItem.price + 3.5 - menuPrice
    : 0;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <StepHeader
        title="Comment souhaitez-vous votre plat ?"
        headline="Choisissez entre le plat seul ou un menu complet"
        onReturn={() => dispatch(exitItemConfig())}
      />

      {/* Selected Item Display */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 p-4 rounded-lg"
        style={brandColors.primaryBgLight}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold" style={brandColors.primaryText}>
              {currentItem.menuItem?.name || "Article sélectionné"}
            </h3>
            <p style={{ color: `${brandColors.primary}dd` }}>
              {currentItem.menuItem?.description || ""}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Menu Type Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Plat Seul */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            variant="outline"
            onClick={() => handleTypeSelect("single")}
            className={`
              w-full h-auto p-6 border-2 transition-all duration-200
              ${
                selectedType === "single"
                  ? "shadow-lg ring-2"
                  : "border-gray-200 hover:border-gray-300"
              }
            `}
            style={
              selectedType === "single"
                ? {
                    borderColor: brandColors.primary,
                    backgroundColor: brandColors.primaryBgLight.backgroundColor,
                    boxShadow: `0 0 0 2px ${brandColors.primary}33`,
                  }
                : {}
            }
          >
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto relative">
                <span className="text-3xl">🍽️</span>
                {selectedType === "single" && (
                  <div
                    className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                    style={brandColors.primaryBg}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={
                    selectedType === "single"
                      ? brandColors.primaryText
                      : { color: "#1f2937" }
                  }
                >
                  Plat seul
                </h3>
                <p
                  className="text-sm mb-3 leading-relaxed"
                  style={
                    selectedType === "single"
                      ? { color: `${brandColors.primary}dd` }
                      : { color: "#6b7280" }
                  }
                >
                  Juste votre plat principal, sans accompagnements
                </p>
                <div
                  className="text-2xl font-bold"
                  style={
                    selectedType === "single"
                      ? { color: `${brandColors.primary}cc` }
                      : { color: "#1f2937" }
                  }
                >
                  {formatPrice(currentItem.menuItem?.price || 0)}
                </div>
              </div>
            </div>
          </Button>
        </motion.div>

        {/* Menu Complet */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            variant="outline"
            onClick={() => handleTypeSelect("menu")}
            className={`
              w-full h-auto p-6 border-2 transition-all duration-200 relative
              ${
                selectedType === "menu"
                  ? "shadow-lg ring-2"
                  : "border-gray-200 hover:border-gray-300"
              }
              ${
                !currentItem.menuItem?.canBeMenu
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }
            `}
            style={
              selectedType === "menu"
                ? {
                    borderColor: brandColors.accent,
                    backgroundColor: `${brandColors.accent}20`,
                    boxShadow: `0 0 0 2px ${brandColors.accent}33`,
                  }
                : {}
            }
            disabled={!currentItem.menuItem?.canBeMenu}
          >
            {currentItem.menuItem?.canBeMenu && savings > 0 && (
              <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                Économisez {formatPrice(savings)}
              </div>
            )}

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto relative">
                <span className="text-3xl">🍽️🍟🥤</span>
                {selectedType === "menu" && (
                  <div
                    className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                    style={brandColors.accentBg}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={
                    selectedType === "menu"
                      ? brandColors.accentText
                      : { color: "#1f2937" }
                  }
                >
                  Menu complet
                </h3>
                <p
                  className="text-sm mb-3 leading-relaxed"
                  style={
                    selectedType === "menu"
                      ? { color: `${brandColors.accent}dd` }
                      : { color: "#6b7280" }
                  }
                >
                  {currentItem.menuItem?.canBeMenu
                    ? "Plat + frites + boisson + sauces incluses"
                    : "Non disponible pour cet article"}
                </p>
                <div
                  className="text-2xl font-bold"
                  style={
                    selectedType === "menu"
                      ? { color: `${brandColors.accent}cc` }
                      : { color: "#9ca3af" }
                  }
                >
                  {currentItem.menuItem?.canBeMenu
                    ? formatPrice(menuPrice)
                    : "Non disponible"}
                </div>
              </div>
            </div>
          </Button>
        </motion.div>
      </div>

      {/* Benefits of Menu */}
      {currentItem.menuItem?.canBeMenu && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-8"
          style={{
            backgroundImage: `linear-gradient(to right, ${brandColors.accent}15, ${brandColors.primary}15)`,
          }}
        >
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
            <span>✨</span>
            <span>Avantages du menu complet</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl mb-1">🍟</div>
              <div className="font-medium text-gray-900">Frites incluses</div>
              <div className="text-gray-600">Votre choix</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl mb-1">🥤</div>
              <div className="font-medium text-gray-900">Boisson incluse</div>
              <div className="text-gray-600">50cl au choix</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl mb-1">🥄</div>
              <div className="font-medium text-gray-900">Sauces incluses</div>
              <div className="text-gray-600">
                {currentItem.menuItem?.includedSauces || 2} au choix
              </div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl mb-1">💰</div>
              <div className="font-medium text-gray-900">Économies</div>
              <div className="font-bold" style={brandColors.accentText}>
                {formatPrice(savings)}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="sticky bottom-4"
      >
        <Button
          onClick={handleContinue}
          disabled={!selectedType}
          className="w-full text-white py-4 text-lg font-medium border-0"
          style={
            !selectedType
              ? { backgroundColor: "#9ca3af" }
              : brandColors.primaryBg
          }
        >
          {selectedType === "menu"
            ? "Configurer mon menu"
            : selectedType === "single"
            ? "Personnaliser mon plat"
            : "Choisissez une option"}
          {selectedType && (
            <span className="ml-2">
              -{" "}
              {formatPrice(
                selectedType === "menu"
                  ? menuPrice
                  : currentItem.menuItem?.price || 0
              )}
            </span>
          )}
        </Button>
      </motion.div>
    </div>
  );
}
