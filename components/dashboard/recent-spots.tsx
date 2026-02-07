"use client";

import Link from "next/link";
import { MapPin, Clock, Star, Eye, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Recently viewed spots - tracks what user clicked on in the app
// (activity cards, map pins, spot details, etc.)
const recentSpots = [
  {
    id: 1,
    name: "Cafe Lumi",
    category: "Food",
    location: "Brooklyn, NY",
    rating: 4.8,
    time: "2 hours ago",
    source: "Browsed on Map",
  },
  {
    id: 2,
    name: "The High Line",
    category: "Sightseeing",
    location: "Manhattan, NY",
    rating: 4.9,
    time: "Yesterday",
    source: "From NYC Itinerary",
  },
  {
    id: 3,
    name: "Please Don't Tell",
    category: "Drinks",
    location: "East Village, NY",
    rating: 4.7,
    time: "2 days ago",
    source: "Creator recommendation",
  },
];

export function RecentSpots() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Eye className="h-4 w-4 text-muted-foreground" />
            Recently Viewed
          </CardTitle>
          <Link href="/saved">
            <Button variant="ghost" size="sm" className="text-xs gap-1">
              View all
              <ChevronRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          Spots you've clicked on while browsing
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {recentSpots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              className="flex items-center gap-3 rounded-lg bg-secondary/30 p-3 transition-colors hover:bg-secondary/50 text-left"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-medium text-foreground truncate">
                    {spot.name}
                  </h4>
                  <Badge variant="secondary" className="text-[10px] shrink-0">
                    {spot.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                  <span className="truncate">{spot.location}</span>
                  <span className="text-border">•</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    <span>{spot.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-1">
                  <Clock className="h-2.5 w-2.5" />
                  {spot.time}
                </div>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
