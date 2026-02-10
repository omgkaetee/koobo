"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, DollarSign } from "lucide-react";

interface ItineraryActivity {
  title: string;
  description?: string;
  location: {
    name: string;
    address?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  startTime?: number;
  endTime?: number;
  cost?: number;
}

interface ItineraryDay {
  day: number;
  activities: ItineraryActivity[];
}

interface TripItineraryProps {
  itinerary: ItineraryDay[];
}

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function TripItinerary({ itinerary }: TripItineraryProps) {
  if (!itinerary || itinerary.length === 0) {
    return (
      <Card className="border-border bg-card">
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">No itinerary items yet.</p>
          <p className="text-sm text-muted-foreground mt-1">
            This trip doesn't have any activities planned.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {itinerary.map((day) => (
        <Card key={day.day} className="border-border bg-card">
          <CardContent className="p-0">
            {/* Day Header */}
            <div className="border-b border-border bg-secondary/50 px-6 py-3">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Day {day.day}</Badge>
                <span className="text-sm text-muted-foreground">
                  {day.activities.length} activities
                </span>
              </div>
            </div>

            {/* Activities */}
            <div className="divide-y divide-border">
              {day.activities.map((activity, index) => (
                <div
                  key={index}
                  className="p-4 hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    {/* Time */}
                    {activity.startTime && (
                      <div className="flex flex-col items-center min-w-[60px] pt-1">
                        <span className="text-sm font-medium">
                          {formatTime(activity.startTime)}
                        </span>
                        {activity.endTime && (
                          <span className="text-xs text-muted-foreground">
                            {formatTime(activity.endTime)}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Activity Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground">
                        {activity.title}
                      </h3>
                      
                      {activity.description && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {activity.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        {/* Location */}
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{activity.location.name}</span>
                        </div>

                        {/* Cost */}
                        {activity.cost !== undefined && activity.cost > 0 && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <DollarSign className="h-3 w-3" />
                            <span>${activity.cost}</span>
                          </div>
                        )}

                        {/* Duration */}
                        {activity.startTime && activity.endTime && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>
                              {Math.round(
                                (activity.endTime - activity.startTime) / (1000 * 60 * 60)
                              )}{" "}
                              hrs
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}