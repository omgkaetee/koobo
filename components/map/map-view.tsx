"use client";

import { useState, useEffect, useCallback } from "react";
import { MapPin, X, Search, Loader2, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SpotDetailCard } from "./spot-detail-card";
import { ErrorState } from "@/components/ui/error-state";
import {
  searchAllSources,
  getPriceDisplay,
  getCategoryDisplay,
  type Place,
} from "@/lib/places-service";

type LocalSpot = {
  id: string;
  name: string;
  category: "food" | "drinks" | "sightseeing" | "event";
  description: string;
  whyRecommended: string;
  source: string;
  estimatedCost: string;
  travelTime: string;
  position: { top: string; left: string };
  coordinates?: { lat: number; lng: number };
  rating?: number;
  reviewCount?: number;
  imageUrl?: string | null;
  url?: string;
  dataSource?: "yelp" | "google" | "local";
};

const defaultSpots: LocalSpot[] = [
  {
    id: "1",
    name: "Russ & Daughters Cafe",
    category: "food",
    description: "Classic NYC Jewish deli known for their bagels and lox.",
    whyRecommended: "Featured in 15+ food blogs with consistent 5-star reviews from locals.",
    source: "Food blogs, Instagram",
    estimatedCost: "$15-25",
    travelTime: "Start point",
    position: { top: "25%", left: "60%" },
    dataSource: "local",
  },
  {
    id: "2",
    name: "The Tenement Museum",
    category: "sightseeing",
    description: "Explore immigrant history in this preserved tenement building.",
    whyRecommended: "Highly rated on travel blogs for authentic NYC history experience.",
    source: "Travel blogs, YouTube tours",
    estimatedCost: "$30",
    travelTime: "5 min walk",
    position: { top: "30%", left: "55%" },
    dataSource: "local",
  },
  {
    id: "3",
    name: "Xi'an Famous Foods",
    category: "food",
    description: "Hand-pulled noodles and cumin lamb burgers.",
    whyRecommended: "Recommended by Anthony Bourdain, featured in 50+ food vlogs.",
    source: "YouTube, Food blogs",
    estimatedCost: "$12-18",
    travelTime: "10 min walk",
    position: { top: "35%", left: "50%" },
    dataSource: "local",
  },
  {
    id: "4",
    name: "The High Line",
    category: "sightseeing",
    description: "Elevated park with art installations and city views.",
    whyRecommended: "Top-rated NYC attraction across travel blogs and social media.",
    source: "Travel blogs, Instagram",
    estimatedCost: "Free",
    travelTime: "15 min subway",
    position: { top: "45%", left: "35%" },
    dataSource: "local",
  },
  {
    id: "5",
    name: "Please Don't Tell",
    category: "drinks",
    description: "Speakeasy hidden behind a phone booth in a hot dog shop.",
    whyRecommended: "Legendary speakeasy mentioned in countless NYC bar guides.",
    source: "Bar blogs, Social media",
    estimatedCost: "$18-22 per drink",
    travelTime: "20 min subway",
    position: { top: "28%", left: "48%" },
    dataSource: "local",
  },
  {
    id: "6",
    name: "Sleep No More",
    category: "event",
    description: "Immersive theater experience based on Macbeth.",
    whyRecommended: "Unique NYC experience consistently praised for innovation.",
    source: "Theater blogs, Reddit",
    estimatedCost: "$100-150",
    travelTime: "10 min walk",
    position: { top: "50%", left: "30%" },
    dataSource: "local",
  },
];

const categoryColors = {
  food: "bg-green-500",
  drinks: "bg-amber-500",
  sightseeing: "bg-blue-500",
  event: "bg-pink-500",
};

const sourceColors = {
  yelp: "bg-red-500",
  google: "bg-blue-500",
  local: "bg-primary",
};

function inferCategory(place: Place): "food" | "drinks" | "sightseeing" | "event" {
  const allTypes = [...(place.categories || []), ...(place.types || [])].map((t) =>
    t.toLowerCase()
  );

  if (allTypes.some((t) => t.includes("bar") || t.includes("pub") || t.includes("cocktail") || t.includes("wine"))) {
    return "drinks";
  }
  if (allTypes.some((t) => t.includes("restaurant") || t.includes("food") || t.includes("cafe") || t.includes("bakery"))) {
    return "food";
  }
  if (allTypes.some((t) => t.includes("event") || t.includes("theater") || t.includes("concert") || t.includes("show"))) {
    return "event";
  }
  return "sightseeing";
}

function placeToSpot(place: Place, index: number): LocalSpot {
  const positions = [
    { top: "20%", left: "30%" },
    { top: "35%", left: "45%" },
    { top: "25%", left: "65%" },
    { top: "50%", left: "25%" },
    { top: "40%", left: "55%" },
    { top: "55%", left: "40%" },
    { top: "30%", left: "70%" },
    { top: "45%", left: "60%" },
    { top: "60%", left: "35%" },
    { top: "35%", left: "25%" },
  ];

  return {
    id: place.id,
    name: place.name,
    category: inferCategory(place),
    description: getCategoryDisplay(place) || "Local business",
    whyRecommended: place.rating
      ? `Rated ${place.rating}/5 with ${place.reviewCount || 0} reviews on ${place.source === "yelp" ? "Yelp" : "Google"}`
      : "Recommended spot in the area",
    source: place.source === "yelp" ? "Yelp" : "Google Places",
    estimatedCost: getPriceDisplay(place) || "Varies",
    travelTime: "Nearby",
    position: positions[index % positions.length],
    coordinates: place.coordinates,
    rating: place.rating,
    reviewCount: place.reviewCount,
    imageUrl: place.imageUrl,
    url: place.url,
    dataSource: place.source,
  };
}

export function MapView() {
  const [selectedSpot, setSelectedSpot] = useState<LocalSpot | null>(null);
  const [spots, setSpots] = useState<LocalSpot[]>(defaultSpots);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchLocation, setSearchLocation] = useState("New York, NY");
  const [hasSearched, setHasSearched] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setSelectedSpot(null);
    setSearchError(null);

    try {
      const results = await searchAllSources({
        query: searchQuery,
        location: searchLocation,
      });

      if (results.length > 0) {
        const newSpots = results.slice(0, 10).map((place, index) => placeToSpot(place, index));
        setSpots(newSpots);
        setHasSearched(true);
      } else {
        setSearchError("No results found. Try a different search term or location.");
      }
    } catch (error) {
      console.error("Search failed:", error);
      setSearchError("Search failed. Please check your connection and try again.");
    } finally {
      setIsSearching(false);
    }
  }, [searchQuery, searchLocation]);

  const handleReset = () => {
    setSpots(defaultSpots);
    setSearchQuery("");
    setSelectedSpot(null);
    setHasSearched(false);
    setSearchError(null);
  };

  return (
    <div className="flex flex-col gap-4 h-[calc(100vh-8rem)]">
      {/* Search bar */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <div className="flex-1 flex gap-2">
              <Input
                placeholder="Search for restaurants, bars, attractions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="flex-1"
              />
              <Input
                placeholder="Location"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-48"
              />
            </div>
            <Button onClick={handleSearch} disabled={isSearching || !searchQuery.trim()}>
              {isSearching ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Search className="h-4 w-4 mr-2" />
              )}
              Search
            </Button>
            {hasSearched && (
              <Button variant="outline" onClick={handleReset}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            )}
          </div>
          {hasSearched && !searchError && (
            <div className="flex gap-2 mt-3">
              <Badge variant="secondary" className="text-xs">
                {spots.filter((s) => s.dataSource === "yelp").length} from Yelp
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {spots.filter((s) => s.dataSource === "google").length} from Google
              </Badge>
            </div>
          )}
          {searchError && (
            <ErrorState
              compact
              type={searchError.includes("No results") ? "not-found" : "network"}
              message={searchError}
              onRetry={handleSearch}
              className="mt-3"
            />
          )}
        </CardContent>
      </Card>

      <div className="flex gap-6 flex-1">
        <Card className="flex-1 border-border bg-card overflow-hidden">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              Map View
              {hasSearched && (
                <Badge variant="outline" className="font-normal">
                  {spots.length} results
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 relative h-[calc(100%-4rem)]">
            {/* Stylized map background */}
            <div className="absolute inset-0 bg-secondary">
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 10 50 Q 30 30, 50 50 T 90 50" stroke="currentColor" fill="none" strokeWidth="0.5" />
                <path d="M 50 10 Q 30 30, 50 50 T 50 90" stroke="currentColor" fill="none" strokeWidth="0.5" />
                <path d="M 20 20 L 80 80" stroke="currentColor" fill="none" strokeWidth="0.3" />
                <path d="M 80 20 L 20 80" stroke="currentColor" fill="none" strokeWidth="0.3" />
              </svg>

              {isSearching ? (
                <div className="absolute inset-0 flex items-center justify-center bg-background/50">
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-sm text-muted-foreground">Searching Yelp and Google Places...</p>
                  </div>
                </div>
              ) : (
                spots.map((spot) => (
                  <button
                    key={spot.id}
                    onClick={() => setSelectedSpot(spot)}
                    className={`absolute transform -translate-x-1/2 -translate-y-full transition-all hover:scale-110 ${
                      selectedSpot?.id === spot.id ? "scale-125 z-10" : ""
                    }`}
                    style={{ top: spot.position.top, left: spot.position.left }}
                  >
                    <div className="relative">
                      <div
                        className={`w-8 h-8 ${categoryColors[spot.category]} rounded-full flex items-center justify-center shadow-lg`}
                      >
                        <MapPin className="h-4 w-4 text-white" />
                      </div>
                      <div
                        className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 ${categoryColors[spot.category]} rotate-45`}
                      />
                      {spot.dataSource && spot.dataSource !== "local" && (
                        <div
                          className={`absolute -top-1 -right-1 w-3 h-3 ${sourceColors[spot.dataSource]} rounded-full border-2 border-background`}
                        />
                      )}
                    </div>
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 text-xs font-medium text-foreground whitespace-nowrap bg-background/90 px-2 py-1 rounded">
                      {spot.name}
                      {spot.rating && (
                        <span className="ml-1 text-primary">{spot.rating}★</span>
                      )}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur rounded-lg p-3 border border-border">
              <p className="text-xs font-medium text-foreground mb-2">Categories</p>
              <div className="space-y-1.5">
                {Object.entries(categoryColors).map(([category, color]) => (
                  <div key={category} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${color}`} />
                    <span className="text-xs text-muted-foreground capitalize">{category}</span>
                  </div>
                ))}
              </div>
              {hasSearched && (
                <>
                  <div className="border-t border-border my-2 pt-2">
                    <p className="text-xs font-medium text-foreground mb-2">Sources</p>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="text-xs text-muted-foreground">Yelp</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="text-xs text-muted-foreground">Google</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Detail panel */}
        <div className="w-80 shrink-0">
          {selectedSpot ? (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute -left-2 top-2 z-10"
                onClick={() => setSelectedSpot(null)}
              >
                <X className="h-4 w-4" />
              </Button>
              <SpotDetailCard spot={selectedSpot} />
            </div>
          ) : (
            <Card className="border-border bg-card h-full flex items-center justify-center">
              <CardContent className="text-center py-12">
                <MapPin className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-sm text-muted-foreground">
                  {hasSearched
                    ? "Click a pin to see details from Yelp or Google"
                    : "Search to find places from Yelp and Google, or click a pin"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
