"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import {
  previousConfigStep,
  nextConfigStep,
  updateCurrentItem,
} from "../../slices/configSlice";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

interface RemovableIngredient {
  id: string;
  name: string;
  description: string;
  image: string;
  category: "vegetables" | "proteins" | "dairy" | "others";
}

const availableIngredients: RemovableIngredient[] = [
  {
    id: "tomato",
    name: "Tomates",
    description: "Tomates fraîches",
    image: "/images/components/tomato.png",
    category: "vegetables",
  },
  {
    id: "lettuce",
    name: "Salade",
    description: "Salade verte croquante",
    image: "/images/components/lettuce.png",
    category: "vegetables",
  },
  {
    id: "onion",
    name: "Oignons",
    description: "Oignons frais",
    image: "/images/components/oignon.png",
    category: "vegetables",
  },
  {
    id: "cucumber",
    name: "Concombre",
    description: "Concombre frais",
    image: "/images/components/cucumber.png",
    category: "vegetables",
  },
  {
    id: "cheese",
    name: "Fromage",
    description: "Fromage fondu",
    image: "/images/components/cheese.png",
    category: "dairy",
  },
  {
    id: "egg",
    name: "Œuf",
    description: "Œuf au plat",
    image: "/images/components/egg.png",
    category: "proteins",
  },
  {
    id: "meat",
    name: "Viande",
    description: "Steak haché",
    image: "/images/components/meat.png",
    category: "proteins",
  },
  {
    id: "steak",
    name: "Steak",
    description: "Steak grillé",
    image: "/images/components/steak.png",
    category: "proteins",
  },
  {
    id: "jambon",
    name: "Jambon",
    description: "Jambon de dinde",
    image: "/images/components/jambon.png",
    category: "proteins",
  },
  {
    id: "olive",
    name: "Olives",
    description: "Olives noires",
    image: "/images/components/olive.png",
    category: "others",
  },
  {
    id: "pepper",
    name: "Poivrons",
    description: "Poivrons grillés",
    image: "/images/components/roll_pepper.png",
    category: "vegetables",
  },
];

export default function IngredientsStep() {
  const dispatch = useAppDispatch();
  const configState = useAppSelector((state) => state.config);
  const brandColors = useBrandColors();
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);

  // Get the current item being configured
  const currentItem = configState.currentItem;

  const handleIngredientToggle = (ingredientName: string) => {
    setRemovedIngredients((prev) => {
      if (prev.includes(ingredientName)) {
        return prev.filter((name) => name !== ingredientName);
      } else {
        return [...prev, ingredientName];
      }
    });
  };

  const handleContinue = () => {
    if (currentItem) {
      const updatedItem = {
        ...currentItem,
        removedIngredients,
      };
      dispatch(updateCurrentItem(updatedItem));
    }
    dispatch(nextConfigStep());
  };

  const handleSkip = () => {
    if (currentItem) {
      const updatedItem = {
        ...currentItem,
        removedIngredients: [],
      };
      dispatch(updateCurrentItem(updatedItem));
    }
    dispatch(nextConfigStep());
  };

  const getIngredientsByCategory = (category: string) => {
    return availableIngredients.filter(
      (ingredient) => ingredient.category === category
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <StepHeader
        title="Ingrédients à enlever"
        headline="Personnalisez votre plat selon vos goûts"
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
                {currentItem.totalPrice.toFixed(2)}€
              </div>
              {removedIngredients.length > 0 && (
                <div className="text-sm text-orange-600">
                  {removedIngredients.length} ingrédient(s) retiré(s)
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Info Message */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
      >
        <div className="flex items-center space-x-2">
          <span className="text-yellow-600">ℹ️</span>
          <p className="text-yellow-800 text-sm">
            Sélectionnez les ingrédients que vous ne souhaitez pas dans votre
            plat. Cette personnalisation est gratuite.
          </p>
        </div>
      </motion.div>

      {/* Ingredients by Category */}
      <div className="space-y-8">
        {[
          { key: "vegetables", name: "Légumes", emoji: "🥬" },
          { key: "proteins", name: "Protéines", emoji: "🥩" },
          { key: "dairy", name: "Produits laitiers", emoji: "🧀" },
          { key: "others", name: "Autres", emoji: "🫒" },
        ].map((category) => {
          const ingredients = getIngredientsByCategory(category.key);

          if (ingredients.length === 0) return null;

          return (
            <div key={category.key}>
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <span>{category.emoji}</span>
                <span>{category.name}</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {ingredients.map((ingredient, index) => {
                  const isRemoved = removedIngredients.includes(
                    ingredient.name
                  );

                  return (
                    <motion.div
                      key={ingredient.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant="outline"
                        onClick={() => handleIngredientToggle(ingredient.name)}
                        className={`
                          w-full h-auto p-4 border-2 transition-all duration-200 relative
                          ${
                            isRemoved
                              ? "border-red-500 bg-red-50"
                              : "border-gray-200 hover:border-gray-300 bg-white"
                          }
                        `}
                      >
                        <div className="text-center space-y-2">
                          <div className="relative w-16 h-16 mx-auto">
                            <Image
                              src={ingredient.image}
                              alt={ingredient.name}
                              width={64}
                              height={64}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            {isRemoved && (
                              <div className="absolute inset-0 bg-red-500/20 rounded-lg flex items-center justify-center">
                                <X className="w-8 h-8 text-red-600" />
                              </div>
                            )}
                          </div>
                          <div>
                            <h4
                              className={`
                              font-medium text-sm
                              ${
                                isRemoved
                                  ? "text-red-900 line-through"
                                  : "text-gray-900"
                              }
                            `}
                            >
                              {ingredient.name}
                            </h4>
                            <p
                              className={`
                              text-xs mt-1
                              ${isRemoved ? "text-red-600" : "text-gray-600"}
                            `}
                            >
                              {isRemoved ? "Retiré" : ingredient.description}
                            </p>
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

      {/* Selected Ingredients Summary */}
      {removedIngredients.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-4 bg-red-50 rounded-lg"
        >
          <h4 className="font-medium text-red-900 mb-2 flex items-center space-x-2">
            <X className="w-4 h-4" />
            <span>Ingrédients à retirer ({removedIngredients.length})</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {removedIngredients.map((ingredient) => (
              <span
                key={ingredient}
                className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Continue Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-12 sticky bottom-4 bg-white border-t pt-6"
      >
        <div className="flex space-x-4">
          <Button variant="outline" onClick={handleSkip} className="flex-1">
            Garder tous les ingrédients
          </Button>
          <Button
            onClick={handleContinue}
            className="flex-1 text-white"
            style={brandColors.primaryBg}
          >
            Continuer
            {removedIngredients.length > 0 && (
              <span className="ml-2">
                ({removedIngredients.length} retiré
                {removedIngredients.length > 1 ? "s" : ""})
              </span>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
