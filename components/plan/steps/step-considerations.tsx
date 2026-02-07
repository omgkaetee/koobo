"use client";

import { Cloud, Route, Anchor } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import type { PlanFormData } from "../plan-wizard";

type Props = {
  formData: PlanFormData;
  updateFormData: (updates: Partial<PlanFormData>) => void;
};

export function StepConsiderations({ formData, updateFormData }: Props) {
  const getDistanceLabel = (value: number) => {
    if (value <= 5) return "5 min walk";
    if (value <= 15) return "15 min walk";
    if (value <= 30) return "30 min transit";
    return "45+ min transit";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
            <Cloud className="h-5 w-5 text-primary" />
          </div>
          <div>
            <Label htmlFor="weather" className="text-sm font-medium text-foreground">
              Weather-Friendly Options
            </Label>
            <p className="text-xs text-muted-foreground">
              Prioritize indoor or covered activities
            </p>
          </div>
        </div>
        <Switch
          id="weather"
          checked={formData.weatherFriendly}
          onCheckedChange={(checked) => updateFormData({ weatherFriendly: checked })}
        />
      </div>

      <div className="space-y-4 rounded-lg bg-secondary p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
            <Route className="h-5 w-5 text-primary" />
          </div>
          <div>
            <Label className="text-sm font-medium text-foreground">
              Distance Tolerance
            </Label>
            <p className="text-xs text-muted-foreground">
              Maximum travel between activities
            </p>
          </div>
        </div>
        <div className="px-2 pt-2">
          <Slider
            value={[formData.distanceTolerance]}
            onValueChange={(value) => updateFormData({ distanceTolerance: value[0] })}
            max={45}
            min={5}
            step={5}
            className="w-full"
          />
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>5 min</span>
            <span className="text-primary font-medium">
              {getDistanceLabel(formData.distanceTolerance)}
            </span>
            <span>45 min</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
            <Anchor className="h-5 w-5 text-primary" />
          </div>
          <div>
            <Label htmlFor="anchor" className="text-sm font-medium text-foreground">
              Anchor Activity (Optional)
            </Label>
            <p className="text-xs text-muted-foreground">
              A must-do activity to build around
            </p>
          </div>
        </div>
        <Input
          id="anchor"
          placeholder="e.g., Broadway show at 7pm, Museum visit..."
          value={formData.anchorActivity}
          onChange={(e) => updateFormData({ anchorActivity: e.target.value })}
          className="bg-secondary border-border"
        />
      </div>
    </div>
  );
}
