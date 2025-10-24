"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Check, ChevronRight } from "lucide-react";
import { goToStep } from "../slices/orderSlice";
import { goToConfigStep } from "../slices/configSlice";

export default function OrderProgress() {
  const dispatch = useAppDispatch();
  const orderState = useAppSelector((state) => state.order);
  const configState = useAppSelector((state) => state.config);

  // Choose which steps to display based on current mode
  const currentSteps = configState.isConfiguring
    ? configState.configSteps
    : orderState.steps;
  const currentStepIndex = configState.isConfiguring
    ? configState.currentConfigStep
    : orderState.currentStep;
  const handleStepClick = configState.isConfiguring
    ? (step: number) => dispatch(goToConfigStep(step))
    : (step: number) => dispatch(goToStep(step));

  return (
    <div className="bg-white px-4 py-3">
      {/* Mode indicator */}
      {configState.isConfiguring && (
        <div className="mb-2 text-center">
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
            Configuration d&apos;article
          </span>
        </div>
      )}

      <div className="flex items-center space-x-2 overflow-x-auto">
        {currentSteps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-shrink-0">
            {/* Step Circle */}
            <motion.button
              onClick={() =>
                step.isCompleted ? handleStepClick(index) : undefined
              }
              className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                transition-colors duration-200
                ${
                  step.isActive
                    ? "bg-blue-600 text-white"
                    : step.isCompleted
                    ? "bg-green-600 text-white cursor-pointer hover:bg-green-700"
                    : "bg-gray-200 text-gray-500"
                }
              `}
              whileHover={step.isCompleted ? { scale: 1.05 } : {}}
              whileTap={step.isCompleted ? { scale: 0.95 } : {}}
            >
              {step.isCompleted ? (
                <Check className="w-4 h-4" />
              ) : (
                <span>{index + 1}</span>
              )}
            </motion.button>

            {/* Step Label */}
            <span
              className={`
              ml-2 text-sm font-medium whitespace-nowrap
              ${
                step.isActive
                  ? "text-blue-600"
                  : step.isCompleted
                  ? "text-green-600"
                  : "text-gray-500"
              }
            `}
            >
              {step.name}
            </span>

            {/* Connector */}
            {index < currentSteps.length - 1 && (
              <ChevronRight className="w-4 h-4 text-gray-300 mx-2 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>

      {/* Mobile Progress Bar */}
      <div className="mt-3 lg:hidden">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Étape {currentStepIndex + 1}</span>
          <span>{currentSteps.length} étapes</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-blue-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentStepIndex + 1) / currentSteps.length) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </div>
  );
}
