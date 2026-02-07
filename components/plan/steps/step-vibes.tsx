"use client";

import {
  Coffee,
  Mountain,
  Palette,
  Utensils,
  TreePine,
  Moon,
  Heart,
  Sparkles,
} from "lucide-react";
import type { PlanFormData } from "../plan-wizard";

const vibeOptions = [
  { value: "chill", label: "Chill", icon: Coffee },
  { value: "adventurous", label: "Adventurous", icon: Mountain },
  { value: "artsy", label: "Artsy", icon: Palette },
  { value: "foodie", label: "Foodie", icon: Utensils },
  { value: "outdoorsy", label: "Outdoorsy", icon: TreePine },
  { value: "nightlife", label: "Nightlife", icon: Moon },
  { value: "romantic", label: "Romantic", icon: Heart },
  { value: "unique", label: "Unique", icon: Sparkles },
];

type Props = {
  formData: PlanFormData;
  updateFormData: (updates: Partial<PlanFormData>) => void;
};

export function StepVibes({ formData, updateFormData }: Props) {
  const toggleVibe = (vibe: string) => {
    const currentVibes = formData.vibes;
    const newVibes = currentVibes.includes(vibe)
      ? currentVibes.filter((v) => v !== vibe)
      : [...currentVibes, vibe];
    updateFormData({ vibes: newVibes });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Select all that apply to your ideal experience.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {vibeOptions.map((vibe) => {
          const isSelected = formData.vibes.includes(vibe.value);
          return (
            <button
              key={vibe.value}
              type="button"
              onClick={() => toggleVibe(vibe.value)}
              className={`flex flex-col items-center rounded-xl border p-4 transition-all ${
                isSelected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-secondary hover:border-primary/50"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground"
                }`}
              >
                <vibe.icon className="h-5 w-5" />
              </div>
              <span className="mt-2 text-sm font-medium text-foreground">
                {vibe.label}
              </span>
            </button>
          );
        })}
      </div>
      {formData.vibes.length > 0 && (
        <p className="text-sm text-primary">
          {formData.vibes.length} vibe{formData.vibes.length > 1 ? "s" : ""} selected
        </p>
      )}
    </div>
  );
}
