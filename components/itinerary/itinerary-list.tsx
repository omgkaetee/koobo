"use client";

import { ActivityCard, type CreatorAttribution } from "./activity-card";
import { cn } from "@/lib/utils";

interface Activity {
  id: number;
  time: string;
  title: string;
  category: "food" | "sightseeing" | "drinks" | "event" | "shopping";
  description: string;
  source: string;
  authenticity: number;
  duration: string;
  distance: string;
  lat: number;
  lng: number;
  creator?: CreatorAttribution;
}

interface ItineraryListProps {
  activities: Activity[];
  selectedId?: number | null;
  onSelectActivity?: (id: number) => void;
}

export function ItineraryList({
  activities,
  selectedId,
  onSelectActivity,
}: ItineraryListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {activities.map((activity) => (
        <div
          key={activity.id}
          id={`activity-${activity.id}`}
          className={cn(
            "transition-all duration-200 rounded-xl",
            selectedId === activity.id && "ring-2 ring-primary ring-offset-2 ring-offset-background scale-[1.02]"
          )}
        >
          <ActivityCard
            {...activity}
            isSelected={selectedId === activity.id}
            onSelect={() => onSelectActivity?.(activity.id)}
          />
        </div>
      ))}
    </div>
  );
}
