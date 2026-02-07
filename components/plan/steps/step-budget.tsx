"use client";

import { DollarSign } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import type { PlanFormData } from "../plan-wizard";

const budgetLevels = [
  { value: 1, label: "$", description: "Budget-friendly", color: "text-green-400" },
  { value: 2, label: "$$", description: "Moderate", color: "text-primary" },
  { value: 3, label: "$$$", description: "Upscale", color: "text-amber-400" },
];

type Props = {
  formData: PlanFormData;
  updateFormData: (updates: Partial<PlanFormData>) => void;
};

export function StepBudget({ formData, updateFormData }: Props) {
  const currentLevel = budgetLevels.find((b) => b.value === formData.budget);

  return (
    <div className="space-y-8">
      <div className="flex justify-center">
        <div className="flex flex-col items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
            <span className={`text-3xl font-bold ${currentLevel?.color}`}>
              {currentLevel?.label}
            </span>
          </div>
          <span className="mt-3 text-lg font-medium text-foreground">
            {currentLevel?.description}
          </span>
        </div>
      </div>

      <div className="space-y-4 px-4">
        <Slider
          value={[formData.budget]}
          onValueChange={(value) => updateFormData({ budget: value[0] })}
          max={3}
          min={1}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          {budgetLevels.map((level) => (
            <span
              key={level.value}
              className={formData.budget === level.value ? "text-primary font-medium" : ""}
            >
              {level.label}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-secondary/50 p-4">
        <div className="flex items-start gap-3">
          <DollarSign className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              {currentLevel?.description} Options
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {formData.budget === 1 &&
                "We'll prioritize free attractions, street food, and budget-friendly activities."}
              {formData.budget === 2 &&
                "A mix of casual dining, popular attractions, and some special experiences."}
              {formData.budget === 3 &&
                "Fine dining, exclusive experiences, and premium attractions."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
