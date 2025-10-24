"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, Check } from "lucide-react";
import { useState } from "react";
import { previousStep, nextStep, setBranch } from "../../slices/orderSlice";
import { RestaurantBranch } from "../../types";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

// Mock data for restaurant branches
const availableBranches: RestaurantBranch[] = [
  {
    id: "majestic-orly",
    name: "Majestic Orly",
    address: "Centre Commercial Orly 2, 94310 Orly",
    phone: "+33 1 49 75 12 34",
    coordinates: {
      lat: 48.7436,
      lng: 2.3674,
    },
    deliveryZones: ["94310", "94390", "94400", "94550"],
    openingHours: {
      monday: { open: "11:00", close: "23:00", isOpen: true },
      tuesday: { open: "11:00", close: "23:00", isOpen: true },
      wednesday: { open: "11:00", close: "23:00", isOpen: true },
      thursday: { open: "11:00", close: "23:00", isOpen: true },
      friday: { open: "11:00", close: "23:30", isOpen: true },
      saturday: { open: "11:00", close: "23:30", isOpen: true },
      sunday: { open: "12:00", close: "22:00", isOpen: true },
    },
  },
  {
    id: "majestic-creteil",
    name: "Majestic Créteil",
    address: "Centre Commercial Créteil Soleil, 94000 Créteil",
    phone: "+33 1 43 77 45 67",
    coordinates: {
      lat: 48.7758,
      lng: 2.4556,
    },
    deliveryZones: ["94000", "94100", "94200", "94360"],
    openingHours: {
      monday: { open: "11:00", close: "23:00", isOpen: true },
      tuesday: { open: "11:00", close: "23:00", isOpen: true },
      wednesday: { open: "11:00", close: "23:00", isOpen: true },
      thursday: { open: "11:00", close: "23:00", isOpen: true },
      friday: { open: "11:00", close: "23:30", isOpen: true },
      saturday: { open: "11:00", close: "23:30", isOpen: true },
      sunday: { open: "12:00", close: "22:00", isOpen: true },
    },
  },
  {
    id: "majestic-saint-maur",
    name: "Majestic Saint Maur",
    address: "98 Boulevard de Créteil, 94100 Saint-Maur-des-Fossés",
    phone: "+33 1 48 83 29 18",
    coordinates: {
      lat: 48.8014,
      lng: 2.4859,
    },
    deliveryZones: ["94100", "94130", "94160", "94210"],
    openingHours: {
      monday: { open: "11:00", close: "23:00", isOpen: true },
      tuesday: { open: "11:00", close: "23:00", isOpen: true },
      wednesday: { open: "11:00", close: "23:00", isOpen: true },
      thursday: { open: "11:00", close: "23:00", isOpen: true },
      friday: { open: "11:00", close: "23:30", isOpen: true },
      saturday: { open: "11:00", close: "23:30", isOpen: true },
      sunday: { open: "12:00", close: "22:00", isOpen: true },
    },
  },
];

export default function BranchSelectionStep() {
  const dispatch = useAppDispatch();
  const orderState = useAppSelector((state) => state.order);
  const brandColors = useBrandColors();
  const [selectedBranch, setSelectedBranch] = useState<RestaurantBranch | null>(
    orderState.selectedBranch
  );

  const handleBranchSelect = (branch: RestaurantBranch) => {
    setSelectedBranch(branch);
  };

  const handleContinue = () => {
    if (selectedBranch) {
      dispatch(setBranch(selectedBranch));
    }
    dispatch(nextStep());
  };
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <StepHeader
        title="Choisissez votre restaurant"
        headline="Sélectionnez le point de retrait ou de livraison"
        returnText={null}
      />

      {/* Order Type Display */}
      {orderState.orderType && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 rounded-lg"
          style={brandColors.primaryBgLight}
        >
          <div className="text-center">
            <p style={brandColors.primaryText}>
              Type de commande:{" "}
              <span className="font-semibold">
                {orderState.orderType === "dine-in" && "Sur place"}
                {orderState.orderType === "takeaway" && "À emporter"}
                {orderState.orderType === "delivery" && "Livraison"}
              </span>
            </p>
          </div>
        </motion.div>
      )}

      {/* Branch Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {availableBranches.map((branch, index) => {
          const isSelected = selectedBranch?.id === branch.id;

          return (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative cursor-pointer border-2 rounded-lg p-6 transition-all border-gray-200 hover:border-gray-300"
              style={
                isSelected
                  ? {
                      borderColor: brandColors.primary,
                      backgroundColor:
                        brandColors.primaryBgLight.backgroundColor,
                      boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`,
                    }
                  : {}
              }
              onClick={() => handleBranchSelect(branch)}
            >
              {isSelected && (
                <div className="absolute top-4 right-4">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={brandColors.primaryBg}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              )}

              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={
                    isSelected ? brandColors.primaryText : { color: "#111827" }
                  }
                >
                  {branch.name}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <MapPin
                      className="w-4 h-4 mt-1 flex-shrink-0"
                      style={{
                        color: isSelected ? brandColors.primary : "#6b7280",
                      }}
                    />
                    <p
                      className="text-sm"
                      style={{
                        color: isSelected
                          ? `${brandColors.primary}dd`
                          : "#4b5563",
                      }}
                    >
                      {branch.address}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Phone
                      className="w-4 h-4 flex-shrink-0"
                      style={{
                        color: isSelected ? brandColors.primary : "#6b7280",
                      }}
                    />
                    <p
                      className="text-sm"
                      style={{
                        color: isSelected
                          ? `${brandColors.primary}dd`
                          : "#4b5563",
                      }}
                    >
                      {branch.phone}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Clock
                      className="w-4 h-4 flex-shrink-0"
                      style={{
                        color: isSelected ? brandColors.primary : "#6b7280",
                      }}
                    />
                    <p
                      className="text-sm"
                      style={{
                        color: isSelected
                          ? `${brandColors.primary}dd`
                          : "#4b5563",
                      }}
                    >
                      Ouvert aujourd&apos;hui: {branch.openingHours.monday.open}{" "}
                      - {branch.openingHours.monday.close}
                    </p>
                  </div>
                </div>

                {orderState.orderType === "delivery" && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p
                      className="text-xs"
                      style={{
                        color: isSelected ? brandColors.primary : "#6b7280",
                      }}
                    >
                      Zones de livraison: {branch.deliveryZones.join(", ")}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-12 text-center"
      >
        <Button
          onClick={handleContinue}
          className="px-8 py-3 text-white"
          disabled={!selectedBranch}
          style={brandColors.primaryBg}
        >
          Continuer
          {selectedBranch && (
            <span className="ml-2">- {selectedBranch.name}</span>
          )}
        </Button>
      </motion.div>
    </div>
  );
}
