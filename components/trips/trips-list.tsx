"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { TripCard, TripCardSkeleton } from "./trip-card";
import { Button } from "@/components/ui/button";
import { Plus, MapPin } from "lucide-react";
import Link from "next/link";

interface TripsListProps {
  userId?: string;
}

export function TripsList({ userId }: TripsListProps) {
  // Get all trips (optionally filtered by userId)
  // If userId is provided, it filters by user; otherwise returns all trips (for demo)
  const trips = useQuery(api.trips.getTripsByUser, userId ? { userId: userId as any } : {});

  if (trips === undefined) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <TripCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="flex justify-center mb-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
            <MapPin className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No trips yet
        </h3>
        <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
          Start planning your next adventure. Create a trip to get personalized recommendations.
        </p>
        <Link href="/plan">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Your First Trip
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {trips.map((trip) => (
        <TripCard key={trip._id} trip={trip} />
      ))}
    </div>
  );
}