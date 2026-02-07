"use client";

import { MapPin, Calendar, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PlanFormData } from "../plan-wizard";

const durations = [
  { value: "few-hours", label: "Few Hours", description: "2-4 hours" },
  { value: "half-day", label: "Half Day", description: "4-6 hours" },
  { value: "full-day", label: "Full Day", description: "8-12 hours" },
  { value: "weekend", label: "Weekend", description: "2 days" },
  { value: "extended", label: "Extended", description: "3+ days" },
];

type Props = {
  formData: PlanFormData;
  updateFormData: (updates: Partial<PlanFormData>) => void;
};

export function StepWhereWhen({ formData, updateFormData }: Props) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="location" className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          Location
        </Label>
        <Input
          id="location"
          placeholder="Enter city or neighborhood..."
          value={formData.location}
          onChange={(e) => updateFormData({ location: e.target.value })}
          className="bg-secondary border-border"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startDate" className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            Start Date
          </Label>
          <Input
            id="startDate"
            type="date"
            value={formData.startDate}
            onChange={(e) => updateFormData({ startDate: e.target.value })}
            className="bg-secondary border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endDate" className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            End Date
          </Label>
          <Input
            id="endDate"
            type="date"
            value={formData.endDate}
            onChange={(e) => updateFormData({ endDate: e.target.value })}
            className="bg-secondary border-border"
          />
        </div>
      </div>

      <div className="space-y-3">
        <Label className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          Duration
        </Label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {durations.map((duration) => (
            <button
              key={duration.value}
              type="button"
              onClick={() => updateFormData({ duration: duration.value })}
              className={`rounded-lg border p-3 text-left transition-all ${
                formData.duration === duration.value
                  ? "border-primary bg-primary/10"
                  : "border-border bg-secondary hover:border-primary/50"
              }`}
            >
              <span className="block text-sm font-medium text-foreground">
                {duration.label}
              </span>
              <span className="text-xs text-muted-foreground">
                {duration.description}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
