"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { OnboardingData } from "../onboarding-wizard";

type Props = {
  data: OnboardingData;
  onUpdate: (updates: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
};

const cuisineOptions = [
  { id: "italian", label: "Italian" },
  { id: "japanese", label: "Japanese" },
  { id: "mexican", label: "Mexican" },
  { id: "thai", label: "Thai" },
  { id: "indian", label: "Indian" },
  { id: "american", label: "American" },
  { id: "mediterranean", label: "Mediterranean" },
  { id: "korean", label: "Korean" },
  { id: "chinese", label: "Chinese" },
  { id: "french", label: "French" },
  { id: "vietnamese", label: "Vietnamese" },
  { id: "middle-eastern", label: "Middle Eastern" },
];

const vibeOptions = [
  { id: "cozy", label: "Cozy & Intimate" },
  { id: "trendy", label: "Trendy & Hip" },
  { id: "upscale", label: "Upscale & Fancy" },
  { id: "casual", label: "Casual & Relaxed" },
  { id: "lively", label: "Lively & Social" },
  { id: "outdoor", label: "Outdoor & Nature" },
  { id: "historic", label: "Historic & Cultural" },
  { id: "artsy", label: "Artsy & Creative" },
];

const budgetOptions = [
  { id: "budget", label: "$", description: "Budget-friendly" },
  { id: "moderate", label: "$$", description: "Moderate" },
  { id: "splurge", label: "$$$", description: "Splurge-worthy" },
] as const;

export function StepPreferences({ data, onUpdate, onNext, onBack }: Props) {
  const { cuisines, vibes, budget } = data.preferences;

  const toggleCuisine = (id: string) => {
    const newCuisines = cuisines.includes(id)
      ? cuisines.filter((c) => c !== id)
      : [...cuisines, id];
    onUpdate({
      preferences: { ...data.preferences, cuisines: newCuisines },
    });
  };

  const toggleVibe = (id: string) => {
    const newVibes = vibes.includes(id)
      ? vibes.filter((v) => v !== id)
      : [...vibes, id];
    onUpdate({
      preferences: { ...data.preferences, vibes: newVibes },
    });
  };

  const setBudget = (id: "budget" | "moderate" | "splurge") => {
    onUpdate({
      preferences: { ...data.preferences, budget: id },
    });
  };

  const canContinue = cuisines.length > 0 && vibes.length > 0 && budget;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Tell us your taste
        </h2>
        <p className="text-muted-foreground mt-1">
          We'll use this to personalize your recommendations
        </p>
      </div>

      {/* Cuisines */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-foreground">
          Favorite cuisines <span className="text-muted-foreground">(pick 3+)</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {cuisineOptions.map((option) => {
            const selected = cuisines.includes(option.id);
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => toggleCuisine(option.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-all",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                {selected && <Check className="h-3 w-3" />}
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vibes */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-foreground">
          Preferred vibes <span className="text-muted-foreground">(pick 2+)</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {vibeOptions.map((option) => {
            const selected = vibes.includes(option.id);
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => toggleVibe(option.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-all",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                {selected && <Check className="h-3 w-3" />}
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-foreground">
          Default budget
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {budgetOptions.map((option) => {
            const selected = budget === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setBudget(option.id)}
                className={cn(
                  "flex flex-col items-center gap-1 p-4 rounded-xl border transition-all",
                  selected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/50"
                )}
              >
                <span
                  className={cn(
                    "text-xl font-bold",
                    selected ? "text-primary" : "text-foreground"
                  )}
                >
                  {option.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Button
          variant="outline"
          size="lg"
          onClick={onBack}
          className="gap-2 bg-transparent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button
          size="lg"
          className="flex-1 gap-2"
          onClick={onNext}
          disabled={!canContinue}
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
