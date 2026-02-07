"use client";

import {
  MapPin,
  Calendar,
  Globe,
  TrendingUp,
  Flame,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Mock stats data
const stats = {
  tripsCompleted: 12,
  placesVisited: 87,
  countriesExplored: 5,
  currentStreak: 3,
  totalSaved: 156,
};

const statItems = [
  {
    label: "Trips Completed",
    value: stats.tripsCompleted,
    icon: Calendar,
    color: "text-primary",
  },
  {
    label: "Places Visited",
    value: stats.placesVisited,
    icon: MapPin,
    color: "text-green-400",
  },
  {
    label: "Countries",
    value: stats.countriesExplored,
    icon: Globe,
    color: "text-blue-400",
  },
  {
    label: "Month Streak",
    value: stats.currentStreak,
    suffix: "mo",
    icon: Flame,
    color: "text-amber-400",
  },
];

export function TripStats() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          Your Stats
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {statItems.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center p-3 rounded-lg bg-secondary/30 text-center"
            >
              <stat.icon className={cn("h-5 w-5 mb-2", stat.color)} />
              <span className="text-2xl font-bold text-foreground">
                {stat.value}
                {stat.suffix && (
                  <span className="text-sm font-normal text-muted-foreground">
                    {stat.suffix}
                  </span>
                )}
              </span>
              <span className="text-xs text-muted-foreground mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Mini progress indicator */}
        <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">This month</span>
            <span className="text-foreground font-medium">2 trips planned</span>
          </div>
          <p className="text-xs text-primary mt-1">
            You're on a roll! Keep the streak going.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
