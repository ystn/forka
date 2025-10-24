"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { previousStep, nextStep } from "../../slices/orderSlice";
import {
  signUp,
  signIn,
  showDiscountPopup,
  hideDiscountPopup,
  showAccountModal,
  hideAccountModal,
  applyDiscount,
} from "../../../auth/slices/authSlice";
import StepHeader from "../shared/StepHeader";
import DiscountPopup from "../modals/DiscountPopup";
import AccountModal from "../modals/AccountModal";
import { useEffect } from "react";
import { User, Crown, Percent } from "lucide-react";
import { useBrandColors } from "../../context/BrandContext";

export default function CartValidationStep() {
  const dispatch = useAppDispatch();
  const orderState = useAppSelector((state) => state.order);
  const authState = useAppSelector((state) => state.auth);
  const brandColors = useBrandColors();

  const calculateSubtotal = () => {
    return orderState.cart.reduce(
      (total, item) => total + item.totalPrice * item.quantity,
      0
    );
  };

  const calculateDiscount = () => {
    if (authState.discountApplied && authState.user?.hasActiveDiscount) {
      return (
        (calculateSubtotal() * (authState.user.discountPercentage || 15)) / 100
      );
    }
    return 0;
  };

  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount();
  };

  // Show discount popup after 3 seconds if user is not authenticated and cart has items
  useEffect(() => {
    const subtotal = orderState.cart.reduce(
      (total, item) => total + item.totalPrice * item.quantity,
      0
    );

    if (
      !authState.isAuthenticated &&
      orderState.cart.length > 0 &&
      subtotal > 10
    ) {
      const timer = setTimeout(() => {
        dispatch(showDiscountPopup());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [orderState.cart, authState.isAuthenticated, dispatch]);

  const handleSignUp = (userData: {
    email: string;
    phone: string;
    firstName: string;
    lastName: string;
    password: string;
  }) => {
    dispatch(signUp(userData));
  };

  const handleSignIn = (credentials: { email: string; password: string }) => {
    // In real app, this would make an API call
    const mockUserData = {
      id: "user-123",
      email: credentials.email,
      firstName: "John",
      lastName: "Doe",
      phone: "+33123456789",
      loyaltyPoints: 250,
      totalOrders: 12,
      memberSince: "2023-01-15",
      hasActiveDiscount: true,
      discountPercentage: 15,
    };

    dispatch(signIn({ email: credentials.email, userData: mockUserData }));
  };

  return (
    <div className="max-w-6xl mx-auto">
      <StepHeader
        title="Validation du panier"
        headline="Vérifiez votre commande"
        onReturn={() => dispatch(previousStep())}
      />

      {/* Cart Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg border p-6 mb-6"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Résumé de votre commande
        </h2>

        {orderState.cart.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Votre panier est vide
          </p>
        ) : (
          <div className="space-y-4">
            {orderState.cart.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex justify-between items-start border-b pb-4"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">
                    {item.menuItem.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Quantité: {item.quantity}
                  </p>
                  {item.selectedSauces.length > 0 && (
                    <p className="text-sm text-gray-600">
                      Sauces:{" "}
                      {item.selectedSauces.map((s) => s.name).join(", ")}
                    </p>
                  )}
                  {item.crossSellItems.length > 0 && (
                    <p className="text-sm text-gray-600">
                      Extras:{" "}
                      {item.crossSellItems.map((c) => c.name).join(", ")}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">
                    {(item.totalPrice * item.quantity).toFixed(2)}€
                  </p>
                </div>
              </div>
            ))}

            <div className="border-t pt-4">
              {/* User Status */}
              {authState.isAuthenticated && authState.user && (
                <div
                  className="mb-4 p-3 rounded-lg"
                  style={brandColors.primaryBgLight}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Crown
                        className="w-5 h-5"
                        style={{ color: brandColors.primary }}
                      />
                      <div>
                        <p
                          className="font-medium"
                          style={brandColors.primaryText}
                        >
                          Bienvenue {authState.user.firstName} !
                        </p>
                        <p
                          className="text-sm"
                          style={{ color: `${brandColors.primary}dd` }}
                        >
                          Points fidélité: {authState.user.loyaltyPoints} •
                          Commandes: {authState.user.totalOrders}
                        </p>
                      </div>
                    </div>
                    {authState.user.hasActiveDiscount && (
                      <div
                        className="flex items-center space-x-1"
                        style={brandColors.accentText}
                      >
                        <Percent className="w-4 h-4" />
                        <span className="text-sm font-medium">
                          -{authState.user.discountPercentage}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Not authenticated CTA */}
              {!authState.isAuthenticated && (
                <div
                  className="mb-4 p-3 rounded-lg border"
                  style={{
                    backgroundColor: brandColors.accentBgLight.backgroundColor,
                    borderColor: `${brandColors.accent}33`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User
                        className="w-5 h-5"
                        style={brandColors.accentText}
                      />
                      <div>
                        <p
                          className="font-medium"
                          style={brandColors.accentText}
                        >
                          Économisez 15% maintenant !
                        </p>
                        <p
                          className="text-sm"
                          style={{ color: `${brandColors.accent}dd` }}
                        >
                          Créez votre compte et profitez de nos avantages
                          fidélité
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={() => dispatch(showAccountModal())}
                      className="text-white text-sm px-4 py-2"
                      style={brandColors.accentBg}
                    >
                      Créer un compte
                    </Button>
                  </div>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Sous-total</span>
                  <span>{calculateSubtotal().toFixed(2)}€</span>
                </div>

                {calculateDiscount() > 0 && (
                  <div
                    className="flex justify-between"
                    style={brandColors.accentText}
                  >
                    <span>
                      Réduction fidélité (-
                      {authState.user?.discountPercentage || 15}%)
                    </span>
                    <span>-{calculateDiscount().toFixed(2)}€</span>
                  </div>
                )}

                <div className="border-t pt-2">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>{calculateTotal().toFixed(2)}€</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <Button
          onClick={() => dispatch(nextStep())}
          className="px-8 py-3 text-white"
          disabled={orderState.cart.length === 0}
          style={brandColors.primaryBg}
        >
          Continuer vers le paiement
        </Button>
      </motion.div>

      {/* Discount Popup */}
      <DiscountPopup
        isVisible={authState.showDiscountPopup}
        onClose={() => dispatch(hideDiscountPopup())}
        onOpenAccountModal={() => dispatch(showAccountModal())}
        cartTotal={calculateSubtotal()}
        discountPercentage={15}
      />

      {/* Account Modal */}
      <AccountModal
        isOpen={authState.showAccountModal}
        onClose={() => dispatch(hideAccountModal())}
        onSignUp={handleSignUp}
        onSignIn={handleSignIn}
        discountPercentage={15}
      />
    </div>
  );
}
