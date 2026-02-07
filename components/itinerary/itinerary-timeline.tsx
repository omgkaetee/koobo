"use client";

import { ActivityCard } from "./activity-card";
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
}

interface ItineraryTimelineProps {
  activities: Activity[];
  selectedId?: number | null;
  onSelectActivity?: (id: number) => void;
}

export function ItineraryTimeline({
  activities,
  selectedId,
  onSelectActivity,
}: ItineraryTimelineProps) {
  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            id={`activity-${activity.id}`}
            className={cn(
              "relative pl-14 transition-all duration-200",
              selectedId === activity.id && "scale-[1.02]"
            )}
          >
            <div className="absolute left-2 top-4 flex flex-col items-center gap-1">
              <button
                type="button"
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium transition-all",
                  selectedId === activity.id
                    ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2 ring-offset-background"
                    : "bg-primary text-primary-foreground"
                )}
                onClick={() => onSelectActivity?.(activity.id)}
              >
                {index + 1}
              </button>
              <div className="text-[10px] font-medium text-muted-foreground text-center leading-tight">
                <span className="block">{activity.time.split(" ")[0]}</span>
                <span className="block">{activity.time.split(" ")[1]}</span>
              </div>
            </div>
            <div
              className={cn(
                "transition-all duration-200 rounded-xl",
                selectedId === activity.id && "ring-2 ring-primary ring-offset-2 ring-offset-background"
              )}
            >
              <ActivityCard
                {...activity}
                isSelected={selectedId === activity.id}
                onSelect={() => onSelectActivity?.(activity.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
