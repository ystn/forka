"use client";

import { motion } from "framer-motion";
import { useAppDispatch } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, MapPin } from "lucide-react";
import { resetOrder } from "../../slices/orderSlice";
import StepHeader from "../shared/StepHeader";

export default function OrderTrackingStep() {
  const dispatch = useAppDispatch();

  return (
    <div className="max-w-4xl mx-auto">
      <StepHeader
        title="Commande confirmée !"
        headline="Votre commande #12345 a été reçue et est en cours de préparation"
        returnText={null}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="font-medium">Temps estimé</span>
            </div>
            <span className="text-blue-600 font-bold">15-20 min</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-green-600" />
              <span className="font-medium">Restaurant</span>
            </div>
            <span className="text-green-600 font-bold">Majestic Burger</span>
          </div>
        </div>

        <div className="space-y-4">
          <Button
            onClick={() => dispatch(resetOrder())}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            Nouvelle commande
          </Button>

          <Button variant="outline" className="w-full">
            Suivre ma commande
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
