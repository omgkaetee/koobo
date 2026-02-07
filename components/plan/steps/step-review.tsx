"use client";

import {
  MapPin,
  Calendar,
  Users,
  Car,
  Sparkles,
  DollarSign,
  Cloud,
  Route,
  Anchor,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PlanFormData } from "../plan-wizard";

type Props = {
  formData: PlanFormData;
};

const formatGroupType = (type: string) => {
  const labels: Record<string, string> = {
    solo: "Solo",
    couple: "Couple",
    friends: "Friends",
    family: "Family",
    kids: "With Kids",
    accessible: "Accessible",
  };
  return labels[type] || type;
};

const formatCommute = (type: string) => {
  const labels: Record<string, string> = {
    walking: "Walking",
    transit: "Public Transit",
    car: "Car",
    mixed: "Mixed",
  };
  return labels[type] || type;
};

const formatDuration = (type: string) => {
  const labels: Record<string, string> = {
    "few-hours": "Few Hours (2-4h)",
    "half-day": "Half Day (4-6h)",
    "full-day": "Full Day (8-12h)",
    weekend: "Weekend (2 days)",
    extended: "Extended (3+ days)",
  };
  return labels[type] || type;
};

const formatBudget = (level: number) => {
  const labels = ["$", "$$", "$$$"];
  return labels[level - 1] || "$";
};

export function StepReview({ formData }: Props) {
  const items = [
    {
      icon: MapPin,
      label: "Location",
      value: formData.location || "Not specified",
    },
    {
      icon: Calendar,
      label: "Duration",
      value: formatDuration(formData.duration),
    },
    {
      icon: Users,
      label: "Group Type",
      value: formData.groupTypes?.length > 0 
        ? formData.groupTypes.map(formatGroupType).join(", ") 
        : "Not specified",
    },
    {
      icon: Car,
      label: "Commute",
      value: formData.commute ? formatCommute(formData.commute) : "Not specified",
    },
    {
      icon: DollarSign,
      label: "Budget",
      value: formatBudget(formData.budget),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <item.icon className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">{item.label}</span>
            </div>
            <span className="text-sm font-medium text-foreground">{item.value}</span>
          </div>
        ))}
      </div>

      {formData.vibes.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Vibes
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.vibes.map((vibe) => (
              <Badge key={vibe} variant="secondary" className="capitalize">
                {vibe}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <div className="text-sm text-muted-foreground">Special Considerations</div>
        <div className="flex flex-wrap gap-2">
          {formData.weatherFriendly && (
            <Badge variant="outline" className="gap-1">
              <Cloud className="h-3 w-3" />
              Weather-friendly
            </Badge>
          )}
          <Badge variant="outline" className="gap-1">
            <Route className="h-3 w-3" />
            {formData.distanceTolerance} min max travel
          </Badge>
          {formData.anchorActivity && (
            <Badge variant="outline" className="gap-1">
              <Anchor className="h-3 w-3" />
              {formData.anchorActivity}
            </Badge>
          )}
        </div>
      </div>

      <div className="rounded-lg bg-primary/10 p-4">
        <p className="text-sm text-primary">
          Ready to generate your personalized itinerary! Our AI will search blogs,
          social media, and trusted sources to find the best authentic experiences.
        </p>
      </div>
    </div>
  );
}
