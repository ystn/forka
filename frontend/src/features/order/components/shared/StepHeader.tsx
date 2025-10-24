"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface StepHeaderProps {
  title: string;
  headline?: string;
  returnText?: string | null;
  onReturn?: () => void;
}

export default function StepHeader({
  title,
  headline,
  returnText = "Retour",
  onReturn,
}: StepHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      {returnText && onReturn ? (
        <Button
          variant="outline"
          onClick={onReturn}
          className="flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{returnText}</span>
        </Button>
      ) : (
        <div></div>
      )}

      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
        {headline && <p className="text-lg text-gray-600">{headline}</p>}
      </div>

      <div></div>
    </div>
  );
}
