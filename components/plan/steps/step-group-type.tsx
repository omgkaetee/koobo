"use client";

import { User, Users, Heart, Baby, Accessibility, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlanFormData } from "../plan-wizard";

const groupTypes = [
  { value: "solo", label: "Solo", icon: User, description: "Just me", exclusive: true },
  { value: "couple", label: "Couple", icon: Heart, description: "Romantic getaway", exclusive: true },
  { value: "friends", label: "Friends", icon: Users, description: "Group adventure", exclusive: false },
  { value: "family", label: "Family", icon: Users, description: "All ages", exclusive: false },
  { value: "kids", label: "With Kids", icon: Baby, description: "Kid-friendly spots", exclusive: false },
  { value: "accessible", label: "Accessible", icon: Accessibility, description: "Mobility-friendly", exclusive: false },
];

type Props = {
  formData: PlanFormData;
  updateFormData: (updates: Partial<PlanFormData>) => void;
};

export function StepGroupType({ formData, updateFormData }: Props) {
  const handleToggle = (value: string, exclusive: boolean) => {
    const current = formData.groupTypes || [];
    
    if (exclusive) {
      // Solo/Couple are exclusive - selecting them clears other selections
      if (current.includes(value)) {
        updateFormData({ groupTypes: [] });
      } else {
        updateFormData({ groupTypes: [value] });
      }
    } else {
      // Others can be combined, but clear Solo/Couple if selecting
      const withoutExclusive = current.filter(
        (v) => !groupTypes.find((g) => g.value === v && g.exclusive)
      );
      
      if (current.includes(value)) {
        updateFormData({ groupTypes: current.filter((v) => v !== value) });
      } else {
        updateFormData({ groupTypes: [...withoutExclusive, value] });
      }
    }
  };

  const isSelected = (value: string) => (formData.groupTypes || []).includes(value);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Select all that apply. Solo and Couple are exclusive options.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {groupTypes.map((group) => {
          const selected = isSelected(group.value);
          return (
            <button
              key={group.value}
              type="button"
              onClick={() => handleToggle(group.value, group.exclusive)}
              className={cn(
                "relative flex flex-col items-center rounded-xl border p-4 transition-all",
                selected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-secondary hover:border-primary/50"
              )}
            >
              {selected && (
                <div className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              )}
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground"
                )}
              >
                <group.icon className="h-6 w-6" />
              </div>
              <span className="mt-3 text-sm font-medium text-foreground">
                {group.label}
              </span>
              <span className="text-xs text-muted-foreground">{group.description}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
