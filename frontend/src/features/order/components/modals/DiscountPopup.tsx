"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, Gift, Star, UserPlus } from "lucide-react";

interface DiscountPopupProps {
  isVisible: boolean;
  onClose: () => void;
  onOpenAccountModal: () => void;
  cartTotal: number;
  discountPercentage: number;
}

export default function DiscountPopup({
  isVisible,
  onClose,
  onOpenAccountModal,
  cartTotal,
  discountPercentage = 15,
}: DiscountPopupProps) {
  const discountAmount = (cartTotal * discountPercentage) / 100;
  const newTotal = cartTotal - discountAmount;

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="fixed bottom-4 right-4 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-2xl p-6 max-w-sm z-40"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="group cursor-pointer absolute right-2 top-2 p-1 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
        >
          <X className="w-4 h-4 group-hover:text-gray-900" />
        </button>

        {/* Content */}
        <div className="pr-6">
          {/* Icon */}
          <div className="flex items-center mb-3">
            <div className="bg-white bg-opacity-20 rounded-full p-2 mr-3">
              <Gift className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Offre spéciale !</h3>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1" />
                <span className="text-sm">Programme fidélité</span>
              </div>
            </div>
          </div>

          {/* Discount Info */}
          <div className="mb-4">
            <p className="text-white mb-2 font-medium">
              Créez votre compte maintenant et économisez{" "}
              <span className="font-bold text-xl text-yellow-200">
                {discountPercentage}%
              </span>{" "}
              sur cette commande !
            </p>

            <div className="bg-white bg-opacity-30 rounded-lg p-3 mb-3 backdrop-blur-sm">
              <div className="flex justify-between items-center text-sm mb-1 text-gray-800">
                <span className="font-medium">Total actuel :</span>
                <span className="font-semibold">{cartTotal.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between items-center text-sm mb-1 text-gray-800">
                <span className="font-medium">
                  Réduction {discountPercentage}% :
                </span>
                <span className="font-semibold text-green-700">
                  -{discountAmount.toFixed(2)}€
                </span>
              </div>
              <div className="border-t border-gray-400 pt-1 mt-1">
                <div className="flex justify-between items-center font-bold text-gray-900">
                  <span>Nouveau total :</span>
                  <span className="text-lg">{newTotal.toFixed(2)}€</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Button
              onClick={onOpenAccountModal}
              className="w-full bg-white text-green-600 hover:bg-gray-100 font-medium"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Créer mon compte
            </Button>

            <button
              onClick={onClose}
              className="w-full text-white text-opacity-80 hover:text-opacity-100 text-sm underline"
            >
              Peut-être plus tard
            </button>
          </div>

          {/* Benefits */}
          <div className="mt-4 pt-4 border-t border-white border-opacity-40">
            <p className="text-xs text-white mb-2 font-medium">
              Autres avantages inclus :
            </p>
            <ul className="text-xs text-white space-y-1">
              <li>• Points fidélité sur chaque commande</li>
              <li>• Offres exclusives régulières</li>
              <li>• Historique de vos commandes</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
