"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus } from "lucide-react";
import { removeFromCart, updateCartItem } from "../slices/orderSlice";
import { RestaurantConfig } from "@/features/restaurant/types";
import { BrandProvider, useBrandColors } from "../context/BrandContext";

interface OrderSidebarProps {
  restaurantConfig: RestaurantConfig;
}

function OrderSidebarContent() {
  const dispatch = useAppDispatch();
  const orderState = useAppSelector((state) => state.order);
  const brandColors = useBrandColors();

  const formatPrice = (price: number) => `${price.toFixed(2)}€`;

  const calculateTotal = () => {
    return orderState.cart.reduce(
      (total, item) => total + item.totalPrice * item.quantity,
      0
    );
  };

  const updateQuantity = (index: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(index));
      return;
    }

    const item = orderState.cart[index];
    dispatch(
      updateCartItem({ index, item: { ...item, quantity: newQuantity } })
    );
  };

  return (
    <div className="bg-white h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-gray-900">Votre commande</h2>
        <p className="text-sm text-gray-600 mt-1">
          {orderState.cart.length} article
          {orderState.cart.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-6">
        {orderState.cart.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">Votre panier est vide</p>
            <p className="text-sm text-gray-400 mt-1">
              Ajoutez des articles pour commencer
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orderState.cart.map((item, index) => (
              <motion.div
                key={`${item.id}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-gray-50 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">
                      {item.menuItem.name}
                    </h4>
                    {item.menuItem.description && (
                      <p className="text-sm text-gray-600 mt-1">
                        {item.menuItem.description}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => dispatch(removeFromCart(index))}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Customizations */}
                {((item.selectedSauces && item.selectedSauces.length > 0) ||
                  (item.removedIngredients &&
                    item.removedIngredients.length > 0) ||
                  (item.crossSellItems && item.crossSellItems.length > 0) ||
                  item.specialInstructions) && (
                  <div className="mb-3 space-y-1">
                    {item.selectedSauces && item.selectedSauces.length > 0 && (
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Sauces:</span>{" "}
                        {item.selectedSauces.map((s) => s.name).join(", ")}
                      </div>
                    )}
                    {item.removedIngredients &&
                      item.removedIngredients.length > 0 && (
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Sans:</span>{" "}
                          {item.removedIngredients.join(", ")}
                        </div>
                      )}
                    {item.crossSellItems && item.crossSellItems.length > 0 && (
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Suppléments:</span>{" "}
                        {item.crossSellItems.map((c) => c.name).join(", ")}
                      </div>
                    )}
                    {item.specialInstructions && (
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Instructions:</span>{" "}
                        {item.specialInstructions}
                      </div>
                    )}
                  </div>
                )}

                {/* Quantity and Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                      className="w-8 h-8 p-0"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="font-medium text-gray-900 min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      className="w-8 h-8 p-0"
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">
                      {formatPrice(item.totalPrice * item.quantity)}
                    </div>
                    {item.quantity > 1 && (
                      <div className="text-sm text-gray-500">
                        {formatPrice(item.totalPrice)} × {item.quantity}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Total and Order Type */}
      {orderState.cart.length > 0 && (
        <div className="border-t p-6">
          {/* Order Type Display */}
          {orderState.orderType && (
            <div
              className="mb-4 p-3 rounded-lg"
              style={brandColors.primaryBgLight}
            >
              <div
                className="text-sm font-medium"
                style={brandColors.primaryText}
              >
                {orderState.orderType === "dine-in" && "Sur place"}
                {orderState.orderType === "takeaway" && "À emporter"}
                {orderState.orderType === "delivery" && "Livraison"}
              </div>
            </div>
          )}

          {/* Total */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Sous-total</span>
              <span>{formatPrice(calculateTotal())}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>TVA (10%)</span>
              <span>{formatPrice(calculateTotal() * 0.1)}</span>
            </div>
            <div className="border-t pt-2">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>{formatPrice(calculateTotal() * 1.1)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrderSidebar({ restaurantConfig }: OrderSidebarProps) {
  return (
    <BrandProvider restaurantConfig={restaurantConfig}>
      <OrderSidebarContent />
    </BrandProvider>
  );
}
