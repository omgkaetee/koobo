"use client";

import { Footprints, Train, Car, Shuffle } from "lucide-react";
import type { PlanFormData } from "../plan-wizard";

const commuteMethods = [
  {
    value: "walking",
    label: "Walking",
    icon: Footprints,
    description: "Stay close to your starting point",
  },
  {
    value: "transit",
    label: "Public Transit",
    icon: Train,
    description: "Explore using buses and trains",
  },
  {
    value: "car",
    label: "Car",
    icon: Car,
    description: "Drive or rideshare between spots",
  },
  {
    value: "mixed",
    label: "Mixed",
    icon: Shuffle,
    description: "Flexible with all options",
  },
];

type Props = {
  formData: PlanFormData;
  updateFormData: (updates: Partial<PlanFormData>) => void;
};

export function StepCommute({ formData, updateFormData }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {commuteMethods.map((method) => (
        <button
          key={method.value}
          type="button"
          onClick={() => updateFormData({ commute: method.value })}
          className={`flex flex-col items-center rounded-xl border p-5 transition-all ${
            formData.commute === method.value
              ? "border-primary bg-primary/10"
              : "border-border bg-secondary hover:border-primary/50"
          }`}
        >
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full ${
              formData.commute === method.value
                ? "bg-primary text-primary-foreground"
                : "bg-background text-muted-foreground"
            }`}
          >
            <method.icon className="h-7 w-7" />
          </div>
          <span className="mt-3 text-sm font-medium text-foreground">
            {method.label}
          </span>
          <span className="mt-1 text-xs text-muted-foreground text-center">
            {method.description}
          </span>
        </button>
      ))}
    </div>
  );
}
