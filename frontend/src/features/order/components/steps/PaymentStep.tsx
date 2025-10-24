"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Wallet, Check } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { previousStep, nextStep } from "../../slices/orderSlice";
import StepHeader from "../shared/StepHeader";
import { useBrandColors } from "../../context/BrandContext";

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  image?: string;
  images?: string[]; // For multiple brand logos
  icon?: React.ComponentType<{ className?: string }>;
  isAvailable: boolean;
  isCard?: boolean;
}

const paymentMethods: PaymentMethod[] = [
  {
    id: "card",
    name: "Carte bancaire",
    description: "Visa, Mastercard, American Express, Maestro",
    images: [
      "/images/payment/visa.png",
      "/images/payment/mastercard.png",
      "/images/payment/american_express.png",
      "/images/payment/maestro.png",
    ],
    isAvailable: true,
    isCard: true,
  },
  {
    id: "paypal",
    name: "PayPal",
    description: "Paiement sécurisé avec PayPal",
    image: "/images/payment/paypal.png",
    isAvailable: true,
    isCard: false,
  },
  {
    id: "apple-pay",
    name: "Apple Pay",
    description: "Paiement rapide avec Touch ID",
    image: "/images/payment/apple_pay.png",
    isAvailable: true,
    isCard: false,
  },
  {
    id: "cash",
    name: "Espèces",
    description: "Paiement en espèces à la livraison/retrait",
    icon: Wallet,
    isAvailable: true,
    isCard: false,
  },
];

export default function PaymentStep() {
  const dispatch = useAppDispatch();
  const orderState = useAppSelector((state) => state.order);
  const brandColors = useBrandColors();
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<string>("");

  const calculateTotal = () => {
    return orderState.cart.reduce(
      (total, item) => total + item.totalPrice * item.quantity,
      0
    );
  };

  const calculateTax = () => {
    return calculateTotal() * 0.1; // 10% TVA
  };

  const handlePaymentMethodSelect = (methodId: string) => {
    setSelectedPaymentMethod(methodId);
  };

  const handleContinue = () => {
    // Here you would normally process the payment
    // For now, we just continue to the next step
    dispatch(nextStep());
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <StepHeader
        title="Paiement"
        headline="Finalisez votre commande"
        onReturn={() => dispatch(previousStep())}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Payment Methods */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Choisissez votre mode de paiement
          </h2>

          <div className="space-y-4">
            {paymentMethods.map((method) => {
              const isSelected = selectedPaymentMethod === method.id;

              return (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative cursor-pointer border-2 rounded-lg p-4 transition-all border-gray-200 hover:border-gray-300"
                  style={
                    isSelected
                      ? {
                          borderColor: brandColors.primary,
                          backgroundColor:
                            brandColors.primaryBgLight.backgroundColor,
                        }
                      : !method.isAvailable
                      ? { opacity: 0.5, cursor: "not-allowed" }
                      : {}
                  }
                  onClick={() =>
                    method.isAvailable && handlePaymentMethodSelect(method.id)
                  }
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

                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3
                        className="font-semibold"
                        style={{
                          color: isSelected
                            ? brandColors.primaryText.color
                            : "#111827",
                        }}
                      >
                        {method.name}
                      </h3>
                      <p
                        className="text-sm"
                        style={{
                          color: isSelected
                            ? `${brandColors.primary}dd`
                            : "#4b5563",
                        }}
                      >
                        {method.description}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      {method.images ? (
                        // Multiple brand logos for carte bancaire
                        method.images.map((imagePath, index) => (
                          <div
                            key={index}
                            className="w-12 h-8 rounded flex items-center justify-center overflow-hidden"
                            style={{
                              backgroundColor: isSelected
                                ? brandColors.primaryBgLight.backgroundColor
                                : "#f9fafb",
                            }}
                          >
                            <Image
                              src={imagePath}
                              alt={`Payment method ${index + 1}`}
                              width={32}
                              height={20}
                              className="object-contain"
                            />
                          </div>
                        ))
                      ) : method.image ? (
                        // Single image for other payment methods
                        <div
                          className={`
                            w-16 h-10 rounded-lg flex items-center justify-center 
                            ${isSelected ? "bg-blue-50" : "bg-white"}
                          `}
                        >
                          <Image
                            src={method.image}
                            alt={method.name}
                            width={48}
                            height={30}
                            className="object-contain"
                          />
                        </div>
                      ) : method.icon ? (
                        // Icon for cash payment
                        <div
                          className={`
                            w-12 h-12 rounded-full flex items-center justify-center
                            ${isSelected ? "bg-blue-100" : "bg-gray-100"}
                          `}
                        >
                          <method.icon
                            className={`
                              w-6 h-6
                              ${isSelected ? "text-blue-600" : "text-gray-600"}
                            `}
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 rounded-lg p-6 sticky top-6"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Récapitulatif
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Sous-total</span>
                <span>{calculateTotal().toFixed(2)}€</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>TVA (10%)</span>
                <span>{calculateTax().toFixed(2)}€</span>
              </div>
              {orderState.orderType === "delivery" && (
                <div className="flex justify-between text-gray-600">
                  <span>Frais de livraison</span>
                  <span>2.50€</span>
                </div>
              )}
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>
                    {(
                      calculateTotal() +
                      calculateTax() +
                      (orderState.orderType === "delivery" ? 2.5 : 0)
                    ).toFixed(2)}
                    €
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2 text-sm text-gray-600">
              <p>
                <strong>Type:</strong>{" "}
                {orderState.orderType === "dine-in" && "Sur place"}
                {orderState.orderType === "takeaway" && "À emporter"}
                {orderState.orderType === "delivery" && "Livraison"}
              </p>
              {orderState.selectedBranch && (
                <p>
                  <strong>Restaurant:</strong> {orderState.selectedBranch.name}
                </p>
              )}
              <p>
                <strong>Articles:</strong> {orderState.cart.length}
              </p>
            </div>

            <Button
              onClick={handleContinue}
              className="w-full mt-6 text-white"
              disabled={!selectedPaymentMethod}
              style={brandColors.accentBg}
            >
              Finaliser la commande
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
