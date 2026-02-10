"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Calendar, Users, MoreHorizontal, ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatTimestamp } from "@/lib/trip-utils";

interface TripCardProps {
  trip: {
    _id: string;
    title: string;
    destination: string;
    startDate: number;
    endDate: number;
    status: string;
    vibes: string[];
    itinerary: { day: number; activities: any[] }[];
  };
}

export function TripCard({ trip }: TripCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "active":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "completed":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "cancelled":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };

  const activityCount = trip.itinerary?.reduce((acc, day) => acc + (day.activities?.length || 0), 0) || 0;

  return (
    <Card className="border-border bg-card hover:border-primary/50 transition-colors group">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Title and Status */}
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-foreground truncate">{trip.title}</h3>
              <Badge variant="outline" className={`text-xs ${getStatusColor(trip.status)}`}>
                {trip.status}
              </Badge>
            </div>

            {/* Destination */}
            <div className="flex items-center gap-2 text-muted-foreground mb-3">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="text-sm truncate">{trip.destination}</span>
            </div>

            {/* Dates */}
            <div className="flex items-center gap-2 text-muted-foreground mb-3">
              <Calendar className="h-4 w-4 shrink-0" />
              <span className="text-sm">
                {formatTimestamp(trip.startDate)} - {formatTimestamp(trip.endDate)}
              </span>
            </div>

            {/* Vibes */}
            {trip.vibes && trip.vibes.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {trip.vibes.slice(0, 3).map((vibe) => (
                  <span
                    key={vibe}
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-secondary text-secondary-foreground"
                  >
                    {vibe}
                  </span>
                ))}
                {trip.vibes.length > 3 && (
                  <span className="text-xs text-muted-foreground">
                    +{trip.vibes.length - 3}
                  </span>
                )}
              </div>
            )}

            {/* Activity Count */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4 shrink-0" />
              <span>{activityCount} activities</span>
            </div>
          </div>

          {/* Action Button */}
          <Link href={`/trips/${trip._id}`}>
            <Button variant="ghost" size="icon" className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export function TripCardSkeleton() {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-5">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <div className="flex gap-1">
            <Skeleton className="h-5 w-12" />
            <Skeleton className="h-5 w-12" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}