"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { TripItinerary } from "@/components/trips/trip-itinerary";
import { DeleteTripDialog } from "@/components/trips/delete-trip-dialog";
import { 
  ArrowLeft, 
  Edit2, 
  MapPin, 
  Calendar, 
  DollarSign,
  Sparkles 
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { formatTimestamp } from "@/lib/trip-utils";

export default function TripDetailPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.tripId as string;
  
  const trip = useQuery(api.trips.getTripById, { tripId: tripId as any });
  const deleteTrip = useMutation(api.trips.deleteTrip);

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

  const handleDelete = async () => {
    try {
      await deleteTrip({ tripId: tripId as any });
      router.push("/trips");
    } catch (error) {
      console.error("Failed to delete trip:", error);
    }
  };

  if (trip === undefined) {
    return (
      <AppShell>
        <div className="mx-auto max-w-4xl">
          <div className="mb-6">
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-48" />
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-32 w-full" />
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  if (!trip) {
    return (
      <AppShell>
        <div className="mx-auto max-w-4xl text-center py-12">
          <h1 className="text-2xl font-bold text-foreground mb-4">Trip Not Found</h1>
          <p className="text-muted-foreground mb-6">The trip you're looking for doesn't exist.</p>
          <Link href="/trips">
            <Button>Back to Trips</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link href="/trips" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Trips
        </Link>

        {/* Trip Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{trip.title}</h1>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={getStatusColor(trip.status)}>
                  {trip.status}
                </Badge>
                {trip.vibes?.map((vibe) => (
                  <span
                    key={vibe}
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-secondary text-secondary-foreground"
                  >
                    {vibe}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/trips/${tripId}/edit`}>
                <Button variant="outline" size="sm" className="gap-2">
                  <Edit2 className="h-4 w-4" />
                  Edit
                </Button>
              </Link>
              <DeleteTripDialog tripTitle={trip.title} onDelete={handleDelete} />
            </div>
          </div>

          {/* Trip Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Destination</p>
                  <p className="font-medium">{trip.destination}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Dates</p>
                  <p className="font-medium">
                    {formatTimestamp(trip.startDate)} - {formatTimestamp(trip.endDate)}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Budget</p>
                  <p className="font-medium">{"$".repeat(trip.budget || 2)}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Itinerary Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold">Itinerary</h2>
          </div>
          <TripItinerary itinerary={trip.itinerary || []} />
        </div>
      </div>
    </AppShell>
  );
}