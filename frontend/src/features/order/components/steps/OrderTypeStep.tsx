"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Store, Package, Truck } from "lucide-react";
import { OrderType } from "../../types";
import { setOrderType, nextStep, previousStep } from "../../slices/orderSlice";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

const orderTypes = [
  {
    id: "dine-in" as OrderType,
    name: "Sur place",
    description: "Consommez directement au restaurant",
    icon: Store,
    estimatedTime: "15-20 min",
    color: "bg-green-50 border-green-200 hover:bg-green-100",
    iconColor: "text-green-600",
  },
  {
    id: "takeaway" as OrderType,
    name: "À emporter",
    description: "Récupérez votre commande au restaurant",
    icon: Package,
    estimatedTime: "10-15 min",
    color: "bg-blue-50 border-blue-200 hover:bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    id: "delivery" as OrderType,
    name: "Livraison",
    description: "Livraison à votre adresse",
    icon: Truck,
    estimatedTime: "25-35 min",
    color: "bg-purple-50 border-purple-200 hover:bg-purple-100",
    iconColor: "text-purple-600",
  },
];

export default function OrderTypeStep() {
  const dispatch = useAppDispatch();
  const orderState = useAppSelector((state) => state.order);
  const brandColors = useBrandColors();

  const handleOrderTypeSelect = (type: OrderType) => {
    dispatch(setOrderType(type));
    // Auto-advance to next step after selection
    setTimeout(() => {
      dispatch(nextStep());
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <StepHeader
        title="Comment souhaitez-vous récupérer votre commande ?"
        headline="Choisissez le mode de livraison qui vous convient le mieux"
        returnText={orderState.currentStep > 0 ? "Retour" : null}
        onReturn={
          orderState.currentStep > 0
            ? () => dispatch(previousStep())
            : undefined
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {orderTypes.map((type, index) => {
          const Icon = type.icon;
          const isSelected = orderState.orderType === type.id;

          return (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                onClick={() => handleOrderTypeSelect(type.id)}
                className="w-full h-auto p-6 border-2 transition-all duration-200"
                style={
                  isSelected
                    ? {
                        borderColor: brandColors.primary,
                        backgroundColor:
                          brandColors.primaryBgLight.backgroundColor,
                        boxShadow:
                          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                      }
                    : {}
                }
              >
                <div className="text-center space-y-4">
                  <div
                    className="w-16 h-16 mx-auto rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: isSelected
                        ? `${brandColors.primary}33`
                        : "white",
                    }}
                  >
                    <Icon
                      className="size-8"
                      style={{
                        color: isSelected
                          ? brandColors.primary
                          : type.iconColor
                              .replace("text-", "#")
                              .replace("blue-600", "2563eb")
                              .replace("green-600", "16a34a")
                              .replace("purple-600", "9333ea"),
                      }}
                    />
                  </div>

                  <div>
                    <h3
                      className="text-xl font-bold mb-2"
                      style={{
                        color: isSelected
                          ? brandColors.primaryText.color
                          : "#111827",
                      }}
                    >
                      {type.name}
                    </h3>
                    <p
                      className="text-sm mb-3"
                      style={{
                        color: isSelected
                          ? `${brandColors.primary}dd`
                          : "#4b5563",
                      }}
                    >
                      {type.description}
                    </p>
                    <div
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: isSelected
                          ? `${brandColors.primary}44`
                          : "#f3f4f6",
                        color: isSelected ? brandColors.primary : "#4b5563",
                      }}
                    >
                      ⏱️ {type.estimatedTime}
                    </div>
                  </div>
                </div>
              </Button>
            </motion.div>
          );
        })}
      </div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 bg-gray-50 rounded-lg p-6"
      >
        <h3 className="font-semibold text-gray-900 mb-3">
          Informations importantes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div>
            <strong style={brandColors.accentText}>Sur place:</strong> Service à
            table, paiement au comptoir ou en ligne
          </div>
          <div>
            <strong style={{ color: brandColors.primary }}>À emporter:</strong>{" "}
            Préparation rapide, récupération au comptoir
          </div>
          <div>
            <strong className="text-purple-600">Livraison:</strong> Frais de
            livraison selon la zone, paiement en ligne
          </div>
        </div>
      </motion.div>
    </div>
  );
}
