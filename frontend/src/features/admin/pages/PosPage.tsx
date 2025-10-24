"use client";

import React from "react";
import Image from "next/image";
import { AdminLayout } from "../layouts/AdminLayout";
import { Button } from "@/components/ui/button";
import { CreditCard, Calculator, Receipt, DollarSign } from "lucide-react";

export function PosPage() {
  return (
    <AdminLayout currentPath="/admin/pos">
      <div className="space-y-6">
        {/* POS Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Point of Sale
            </h2>
            <p className="text-gray-600 mt-1">
              Process in-store orders and payments
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Receipt className="w-4 h-4" />
              Print Receipt
            </Button>
            <Button className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              New Sale
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Product Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Categories */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  "Burgers",
                  "Baguettes",
                  "Gratins",
                  "Sandwiches",
                  "Drinks",
                  "Desserts",
                ].map((category) => (
                  <Button
                    key={category}
                    variant="outline"
                    className="h-12 text-sm"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Products */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">Products</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  {
                    name: "Burger Classic",
                    price: "€12.50",
                    image: "/images/majestic/burger-classic/menu-180.jpeg",
                  },
                  {
                    name: "Baguette Bavette",
                    price: "€9.75",
                    image:
                      "/images/majestic/baguette/baguette-bavette-epicee.jpeg",
                  },
                  {
                    name: "Gratin Montagnard",
                    price: "€14.20",
                    image:
                      "/images/majestic/creamy-gratin-club/gratin-montagnard.jpeg",
                  },
                  {
                    name: "Le Frenchie",
                    price: "€13.80",
                    image:
                      "/images/majestic/burgers-maison/le-frenchie-fondant.jpeg",
                  },
                  {
                    name: "Chicken Burger",
                    price: "€11.90",
                    image:
                      "/images/majestic/burger-classic/menu-chicken-burger.jpeg",
                  },
                  {
                    name: "Kefta Signature",
                    price: "€10.50",
                    image:
                      "/images/majestic/baguette/baguette-kefta-signature.jpeg",
                  },
                ].map((product) => (
                  <div
                    key={product.name}
                    className="p-3 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="w-full h-20 bg-gray-100 rounded-md mb-2 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="font-medium text-sm text-gray-900 mb-1">
                      {product.name}
                    </h4>
                    <p className="text-blue-600 font-semibold text-sm">
                      {product.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Current Order */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">
                Current Order
              </h3>
              <div className="space-y-3">
                {[
                  { name: "Burger Classic", qty: 2, price: 12.5 },
                  { name: "Fries", qty: 1, price: 4.5 },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-gray-100"
                  >
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-gray-600">Qty: {item.qty}</p>
                    </div>
                    <p className="font-semibold">
                      €{(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold">€29.50</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Tax (10%):</span>
                  <span className="font-semibold">€2.95</span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total:</span>
                  <span>€32.45</span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">
                Payment Method
              </h3>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <Button
                  variant="outline"
                  className="flex items-center gap-2 h-12"
                >
                  <CreditCard className="w-4 h-4" />
                  Card
                </Button>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 h-12"
                >
                  <DollarSign className="w-4 h-4" />
                  Cash
                </Button>
              </div>

              <div className="space-y-2">
                <Button className="w-full h-12 text-lg font-semibold">
                  Process Payment
                </Button>
                <Button variant="outline" className="w-full">
                  Save for Later
                </Button>
                <Button
                  variant="outline"
                  className="w-full text-red-600 hover:text-red-700"
                >
                  Clear Order
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Calculator className="w-4 h-4 mr-2" />
                  Calculator
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Receipt className="w-4 h-4 mr-2" />
                  Reprint Last Receipt
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
