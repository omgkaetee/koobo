"use client";

import {
  Utensils,
  Wine,
  Camera,
  CalendarDays,
  DollarSign,
  Clock,
  MessageSquare,
  Bookmark,
  Navigation,
  Star,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Spot = {
  id: string;
  name: string;
  category: "food" | "drinks" | "sightseeing" | "event";
  description: string;
  whyRecommended: string;
  source: string;
  estimatedCost: string;
  travelTime: string;
  coordinates?: { lat: number; lng: number };
  rating?: number;
  reviewCount?: number;
  imageUrl?: string | null;
  url?: string;
  dataSource?: "yelp" | "google" | "local";
};

type Props = {
  spot: Spot;
};

const categoryConfig = {
  food: { icon: Utensils, color: "text-green-400", bg: "bg-green-400/10" },
  drinks: { icon: Wine, color: "text-amber-400", bg: "bg-amber-400/10" },
  sightseeing: { icon: Camera, color: "text-blue-400", bg: "bg-blue-400/10" },
  event: { icon: CalendarDays, color: "text-pink-400", bg: "bg-pink-400/10" },
};

const sourceConfig = {
  yelp: { name: "Yelp", color: "bg-red-500" },
  google: { name: "Google", color: "bg-blue-500" },
  local: { name: "Curated", color: "bg-primary" },
};

export function SpotDetailCard({ spot }: Props) {
  const { icon: CategoryIcon, color, bg } = categoryConfig[spot.category];
  const sourceInfo = sourceConfig[spot.dataSource || "local"];

  const handleDirections = () => {
    if (spot.coordinates) {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${spot.coordinates.lat},${spot.coordinates.lng}`,
        "_blank"
      );
    }
  };

  const handleOpenSource = () => {
    if (spot.url) {
      window.open(spot.url, "_blank");
    }
  };

  return (
    <Card className="border-border bg-card">
      {spot.imageUrl && (
        <div className="relative h-40 overflow-hidden rounded-t-lg">
          <img
            src={spot.imageUrl || "/placeholder.svg"}
            alt={spot.name}
            className="w-full h-full object-cover"
            crossOrigin="anonymous"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        </div>
      )}
      <CardHeader className={spot.imageUrl ? "pt-3 pb-3" : "pb-3"}>
        <div className="flex items-start gap-3">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${bg}`}>
            <CategoryIcon className={`h-6 w-6 ${color}`} />
          </div>
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg leading-tight">{spot.name}</CardTitle>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <Badge variant="secondary" className="capitalize text-xs">
                {spot.category}
              </Badge>
              {spot.dataSource && (
                <Badge
                  variant="outline"
                  className="text-xs gap-1"
                >
                  <span className={`w-2 h-2 rounded-full ${sourceInfo.color}`} />
                  {sourceInfo.name}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {spot.rating && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= Math.round(spot.rating || 0)
                      ? "fill-amber-400 text-amber-400"
                      : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{spot.rating}</span>
            {spot.reviewCount && (
              <span className="text-sm text-muted-foreground">
                ({spot.reviewCount.toLocaleString()} reviews)
              </span>
            )}
          </div>
        )}

        <p className="text-sm text-muted-foreground">{spot.description}</p>

        <div className="rounded-lg bg-primary/10 p-3">
          <div className="flex items-start gap-2">
            <MessageSquare className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-primary">Why we recommend it</p>
              <p className="text-xs text-muted-foreground mt-1">{spot.whyRecommended}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MessageSquare className="h-4 w-4" />
              <span>Source</span>
            </div>
            <span className="text-foreground">{spot.source}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span>Est. Cost</span>
            </div>
            <span className="text-foreground">{spot.estimatedCost}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Travel Time</span>
            </div>
            <span className="text-foreground">{spot.travelTime}</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            className="flex-1 gap-2"
            onClick={handleDirections}
            disabled={!spot.coordinates}
          >
            <Navigation className="h-4 w-4" />
            Directions
          </Button>
          <Button variant="outline" size="icon">
            <Bookmark className="h-4 w-4" />
          </Button>
          {spot.url && (
            <Button variant="outline" size="icon" onClick={handleOpenSource}>
              <ExternalLink className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
