"use client";

import { useState } from "react";
import {
  Utensils,
  Wine,
  Camera,
  CalendarDays,
  MapPin,
  Trash2,
  StickyNote,
  Grid,
  List,
  Search,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type SavedSpot = {
  id: number;
  name: string;
  category: "food" | "drinks" | "sightseeing" | "event";
  location: string;
  vibes: string[];
  note?: string;
  savedAt: string;
};

const savedSpots: SavedSpot[] = [
  {
    id: 1,
    name: "Russ & Daughters Cafe",
    category: "food",
    location: "Lower East Side, NYC",
    vibes: ["foodie", "chill"],
    note: "Must try the bagel with lox!",
    savedAt: "2 days ago",
  },
  {
    id: 2,
    name: "The High Line",
    category: "sightseeing",
    location: "Chelsea, NYC",
    vibes: ["outdoorsy", "artsy"],
    savedAt: "3 days ago",
  },
  {
    id: 3,
    name: "Please Don't Tell",
    category: "drinks",
    location: "East Village, NYC",
    vibes: ["nightlife", "unique"],
    note: "Need to make reservation!",
    savedAt: "1 week ago",
  },
  {
    id: 4,
    name: "Sleep No More",
    category: "event",
    location: "Chelsea, NYC",
    vibes: ["artsy", "unique"],
    savedAt: "1 week ago",
  },
  {
    id: 5,
    name: "Cafe Lumi",
    category: "food",
    location: "Brooklyn, NYC",
    vibes: ["chill", "romantic"],
    savedAt: "2 weeks ago",
  },
  {
    id: 6,
    name: "The Tenement Museum",
    category: "sightseeing",
    location: "Lower East Side, NYC",
    vibes: ["artsy"],
    note: "Book the evening tour",
    savedAt: "2 weeks ago",
  },
];

const categoryConfig = {
  food: { icon: Utensils, color: "text-green-400", bg: "bg-green-400/10" },
  drinks: { icon: Wine, color: "text-amber-400", bg: "bg-amber-400/10" },
  sightseeing: { icon: Camera, color: "text-blue-400", bg: "bg-blue-400/10" },
  event: { icon: CalendarDays, color: "text-pink-400", bg: "bg-pink-400/10" },
};

export function SavedSpots() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSpots = savedSpots.filter((spot) => {
    const matchesCategory = categoryFilter === "all" || spot.category === categoryFilter;
    const matchesSearch =
      spot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spot.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Saved Spots</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {savedSpots.length} spots saved
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("grid")}
            className={cn(view === "grid" && "bg-secondary")}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("list")}
            className={cn(view === "list" && "bg-secondary")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search saved spots..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-secondary border-border"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[150px] bg-secondary border-border">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="food">Food</SelectItem>
                  <SelectItem value="drinks">Drinks</SelectItem>
                  <SelectItem value="sightseeing">Sightseeing</SelectItem>
                  <SelectItem value="event">Events</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div
        className={cn(
          view === "grid"
            ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            : "space-y-3"
        )}
      >
        {filteredSpots.map((spot) => {
          const { icon: CategoryIcon, color, bg } = categoryConfig[spot.category];
          return (
            <Card
              key={spot.id}
              className="border-border bg-card transition-all hover:border-primary/30"
            >
              <CardContent className={cn("p-4", view === "list" && "flex items-center gap-4")}>
                <div className={cn("flex items-start gap-3", view === "list" && "flex-1")}>
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${bg}`}>
                    <CategoryIcon className={`h-5 w-5 ${color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{spot.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{spot.location}</span>
                    </div>
                  </div>
                </div>

                {view === "grid" && (
                  <>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {spot.vibes.map((vibe) => (
                        <Badge key={vibe} variant="secondary" className="text-xs capitalize">
                          {vibe}
                        </Badge>
                      ))}
                    </div>

                    {spot.note && (
                      <div className="flex items-start gap-2 mt-3 p-2 rounded-lg bg-secondary/50">
                        <StickyNote className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                        <p className="text-xs text-muted-foreground">{spot.note}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                      <span className="text-xs text-muted-foreground">Saved {spot.savedAt}</span>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </>
                )}

                {view === "list" && (
                  <div className="flex items-center gap-4">
                    <div className="flex gap-1.5">
                      {spot.vibes.slice(0, 2).map((vibe) => (
                        <Badge key={vibe} variant="secondary" className="text-xs capitalize">
                          {vibe}
                        </Badge>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {spot.savedAt}
                    </span>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredSpots.length === 0 && (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <MapPin className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              {searchQuery || categoryFilter !== "all" ? "No spots match your filters" : "No saved spots yet"}
            </h3>
            <p className="mt-1 text-center text-sm text-muted-foreground max-w-sm">
              {searchQuery || categoryFilter !== "all"
                ? "Try adjusting your search or category filter"
                : "Save spots from your itineraries or the map to quickly access them later"}
            </p>
            {!searchQuery && categoryFilter === "all" && (
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => window.location.href = "/map"} className="gap-2 bg-transparent">
                  <Camera className="h-4 w-4" />
                  Explore Map
                </Button>
                <Button onClick={() => window.location.href = "/plan"} className="gap-2">
                  <CalendarDays className="h-4 w-4" />
                  Plan a Trip
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
