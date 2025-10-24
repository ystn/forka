"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAppSelector } from "@/lib/hooks";
import { RestaurantConfig } from "@/features/restaurant/types";
import { BrandProvider } from "../context/BrandContext";
import OrderTypeStep from "./steps/OrderTypeStep";
import CategoryStep from "./steps/CategoryStep";
import MenuTypeStep from "./steps/MenuTypeStep";
import SaucesStep from "./steps/SaucesStep";
import FriesStep from "./steps/FriesStep";
import IngredientsStep from "./steps/IngredientsStep";
import DrinksStep from "./steps/DrinksStep";
import CrossSellStep from "./steps/CrossSellStep";
import CartValidationStep from "./steps/CartValidationStep";
import BranchSelectionStep from "./steps/BranchSelectionStep";
import PaymentStep from "./steps/PaymentStep";
import OrderProgress from "./OrderProgress";

// Main order step components
const mainStepComponents = {
  OrderTypeStep,
  CategoryStep,
  CartValidationStep,
  BranchSelectionStep,
  PaymentStep,
};

// Item configuration step components
const configStepComponents = {
  MenuTypeStep,
  SaucesStep,
  FriesStep,
  IngredientsStep,
  DrinksStep,
  CrossSellStep,
};

interface OrderContainerProps {
  restaurantConfig: RestaurantConfig;
}

export default function OrderContainer({
  restaurantConfig,
}: OrderContainerProps) {
  // Get state directly from Redux store
  const orderState = useAppSelector((state) => state.order);
  const configState = useAppSelector((state) => state.config);

  // Determine which stepper to use and get the current step
  const isConfiguring = configState.isConfiguring;
  const currentStepData = isConfiguring
    ? configState.configSteps[configState.currentConfigStep]
    : orderState.steps[orderState.currentStep];

  // Get the appropriate component
  const StepComponent = isConfiguring
    ? configStepComponents[
        currentStepData.component as keyof typeof configStepComponents
      ]
    : mainStepComponents[
        currentStepData.component as keyof typeof mainStepComponents
      ];

  return (
    <BrandProvider restaurantConfig={restaurantConfig}>
      <div className="min-h-screen">
        {/* Progress Bar */}
        <div className="sticky top-0 z-10 bg-white border-b">
          <OrderProgress />
        </div>

        {/* Step Content */}
        <div className="p-4 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStepData.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {StepComponent && <StepComponent />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </BrandProvider>
  );
}
