"use client";

import React from "react";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Search,
  Brain,
  Map,
  CheckCircle2,
  Instagram,
  Youtube,
  Globe,
  MapPin,
  ChevronRight,
  Utensils,
  Coffee,
  Camera,
  RotateCcw,
  PenLine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ErrorState } from "@/components/ui/error-state";

// TikTok icon
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

type Props = {
  location: string;
  duration?: string;
  vibes?: string[];
  groupTypes?: string[];
  budget?: number;
  onComplete: (itinerary?: { day: number; activities: any[] }[]) => void;
  onError?: () => void;
  onModify?: () => void;
  simulateError?: boolean;
};

type GenerationPhase = {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
  sources?: { icon: React.ElementType; label: string }[];
};

const phases: GenerationPhase[] = [
  {
    id: "searching",
    label: "Searching sources",
    description: "Finding authentic recommendations from trusted creators",
    icon: Search,
    sources: [
      { icon: Instagram, label: "Instagram" },
      { icon: TikTokIcon, label: "TikTok" },
      { icon: Youtube, label: "YouTube" },
      { icon: Globe, label: "Blogs" },
    ],
  },
  {
    id: "analyzing",
    label: "Analyzing content",
    description: "Filtering out tourist traps and sponsored content",
    icon: Brain,
  },
  {
    id: "building",
    label: "Building itinerary",
    description: "Optimizing routes and timing for your preferences",
    icon: Map,
  },
  {
    id: "complete",
    label: "Itinerary ready!",
    description: "Your personalized trip has been generated",
    icon: CheckCircle2,
  },
];

// Creator picks data with location matching
type CreatorPick = {
  id: string;
  name: string;
  category: string;
  description: string;
  creator: {
    username: string;
    displayName: string;
    platform: "instagram" | "tiktok";
    avatar: string;
  };
  regions: string[]; // For location matching
};

const allCreatorPicks: CreatorPick[] = [
  // NYC picks
  {
    id: "nyc-1",
    name: "Russ & Daughters Cafe",
    category: "Restaurant",
    description: "Classic NYC Jewish deli - the lox bagel is unmatched",
    creator: {
      username: "@foodieexplorer",
      displayName: "Sarah Chen",
      platform: "instagram",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: ["NYC", "New York", "Manhattan", "Brooklyn"],
  },
  {
    id: "nyc-2",
    name: "Please Don't Tell",
    category: "Bar",
    description: "Hidden speakeasy through a phone booth",
    creator: {
      username: "@localvibes.nyc",
      displayName: "NYC Local Vibes",
      platform: "instagram",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: ["NYC", "New York", "East Village"],
  },
  {
    id: "nyc-3",
    name: "The High Line at Sunset",
    category: "Attraction",
    description: "Skip the crowds, go at golden hour for the best views",
    creator: {
      username: "@wanderlust.mike",
      displayName: "Mike Thompson",
      platform: "tiktok",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: ["NYC", "New York", "Chelsea"],
  },
  // Tokyo picks
  {
    id: "tokyo-1",
    name: "Tsukiji Outer Market",
    category: "Food Market",
    description: "Go early for the freshest sushi breakfast",
    creator: {
      username: "@hiddentokyo",
      displayName: "Tokyo Secrets",
      platform: "instagram",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: ["Tokyo", "Japan", "Tsukiji"],
  },
  {
    id: "tokyo-2",
    name: "Golden Gai",
    category: "Nightlife",
    description: "Tiny bars with big character - pick one and make friends",
    creator: {
      username: "@streetfood.king",
      displayName: "Marcus Lee",
      platform: "tiktok",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: ["Tokyo", "Japan", "Shinjuku"],
  },
  // Paris picks
  {
    id: "paris-1",
    name: "Le Comptoir du Panthéon",
    category: "Cafe",
    description: "Best people-watching spot with perfect croissants",
    creator: {
      username: "@travelwithanna",
      displayName: "Anna Rodriguez",
      platform: "tiktok",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: ["Paris", "France", "Latin Quarter"],
  },
  // Generic/trending picks (fallback)
  {
    id: "trending-1",
    name: "Local Food Tour",
    category: "Experience",
    description: "Always find a walking food tour - best way to discover a city",
    creator: {
      username: "@foodieexplorer",
      displayName: "Sarah Chen",
      platform: "instagram",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: [],
  },
  {
    id: "trending-2",
    name: "Neighborhood Coffee Shop",
    category: "Cafe",
    description: "Skip chains, ask locals for their favorite morning spot",
    creator: {
      username: "@budget.backpacker",
      displayName: "Budget Backpacker",
      platform: "tiktok",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: [],
  },
  {
    id: "trending-3",
    name: "Sunset Viewpoint",
    category: "Attraction",
    description: "Every city has one - Google '[city] best sunset spot'",
    creator: {
      username: "@wanderlust.mike",
      displayName: "Mike Thompson",
      platform: "tiktok",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    regions: [],
  },
];

// Get recommendations based on location (with fallback)
function getCreatorPicks(searchLocation: string): { picks: CreatorPick[]; isLocationMatch: boolean } {
  const normalizedLocation = searchLocation.toLowerCase();
  
  // Try to find location-specific picks
  const locationPicks = allCreatorPicks.filter((pick) =>
    pick.regions.some((region) => 
      normalizedLocation.includes(region.toLowerCase()) ||
      region.toLowerCase().includes(normalizedLocation)
    )
  );

  if (locationPicks.length >= 2) {
    return { picks: locationPicks.slice(0, 3), isLocationMatch: true };
  }

  // Fall back to trending/generic picks
  const trendingPicks = allCreatorPicks.filter((pick) => pick.regions.length === 0);
  return { picks: trendingPicks.slice(0, 3), isLocationMatch: false };
}

// Generate itinerary based on trip preferences
function generateItinerary({
  location,
  duration,
  vibes,
  groupTypes,
  budget,
}: {
  location: string;
  duration: string;
  vibes: string[];
  groupTypes: string[];
  budget: number;
}) {
  const numDays = duration === "half-day" ? 1 :
                  duration === "full-day" ? 1 :
                  duration === "weekend" ? 2 :
                  duration === "extended" ? 3 : 1;
  
  const itinerary = [];
  
  for (let day = 1; day <= numDays; day++) {
    const activities = [];
    
    // Morning activity
    activities.push({
      title: `${location} Morning Walk`,
      description: `Explore ${location} with ${vibes[0] || "local"} vibes`,
      location: {
        name: `${location} Downtown`,
        address: "Main District",
      },
      startTime: Date.now() + (day - 1) * 24 * 60 * 60 * 1000 + 9 * 60 * 60 * 1000,
      endTime: Date.now() + (day - 1) * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000,
    });
    
    // Lunch
    activities.push({
      title: "Local Cuisine",
      description: `Perfect for ${groupTypes[0] || "travelers"}`,
      location: {
        name: "Local Favorite",
        address: "City Center",
      },
      startTime: Date.now() + (day - 1) * 24 * 60 * 60 * 1000 + 12.5 * 60 * 60 * 1000,
      endTime: Date.now() + (day - 1) * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000,
      cost: budget * 15,
    });
    
    // Afternoon activity
    activities.push({
      title: `${location} Highlights`,
      description: "Must-see attractions and hidden gems",
      location: {
        name: "Tourist District",
        address: "Various locations",
      },
      startTime: Date.now() + (day - 1) * 24 * 60 * 60 * 1000 + 14.5 * 60 * 60 * 1000,
      endTime: Date.now() + (day - 1) * 24 * 60 * 60 * 1000 + 17.5 * 60 * 60 * 1000,
    });
    
    // Dinner (if not half-day)
    if (duration !== "half-day") {
      activities.push({
        title: "Dinner Experience",
        description: "Evening dining with local flavor",
        location: {
          name: "Recommended Restaurant",
          address: "Downtown",
        },
        startTime: Date.now() + (day - 1) * 24 * 60 * 60 * 1000 + 19 * 60 * 60 * 1000,
        endTime: Date.now() + (day - 1) * 24 * 60 * 60 * 1000 + 21 * 60 * 60 * 1000,
        cost: budget * 25,
      });
    }
    
    itinerary.push({ day, activities });
  }
  
  return itinerary;
}

// Mock nearby spots
const mockNearbySpots = [
  {
    id: "spot-1",
    name: "Spot One",
    category: "Restaurant",
    description: "Description of Spot One",
    distance: "1 km",
  },
  {
    id: "spot-2",
    name: "Spot Two",
    category: "Bar",
    description: "Description of Spot Two",
    distance: "2 km",
  },
  {
    id: "spot-3",
    name: "Spot Three",
    category: "Attraction",
    description: "Description of Spot Three",
    distance: "3 km",
  },
];

export function StepGenerating({ 
  location, 
  duration = "half-day",
  vibes = [],
  groupTypes = [],
  budget = 2,
  onComplete, 
  onError, 
  onModify, 
  simulateError = false 
}: Props) {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [foundItems, setFoundItems] = useState<string[]>([]);
  const [hasError, setHasError] = useState(false);
  const [creatorPicks, setCreatorPicks] = useState<CreatorPick[]>([]);
  const [isLocationMatch, setIsLocationMatch] = useState(false);
  const [userLocation, setUserLocation] = useState<string | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [nearbySpots, setNearbySpots] = useState(mockNearbySpots);

  // Get creator picks when error occurs
  useEffect(() => {
    if (hasError && creatorPicks.length === 0) {
      const { picks, isLocationMatch: matched } = getCreatorPicks(location || "");
      setCreatorPicks(picks);
      setIsLocationMatch(matched);
    }
  }, [hasError, location, creatorPicks.length]);

  // Simulated found items
  const mockFoundItems = [
    "Found 3 recommendations from @foodieexplorer",
    "Discovered hidden gem from local blog",
    "Verified 8 authentic spots",
    "Added trending location from TikTok",
    "Found 2 off-the-beaten-path experiences",
  ];

  useEffect(() => {
    // Progress through phases
    const phaseTimings = [3000, 2500, 2000, 1000]; // ms per phase

    let phaseTimeout: NodeJS.Timeout;
    let itemInterval: NodeJS.Timeout;

    const advancePhase = (phase: number) => {
      if (phase < phases.length - 1) {
        phaseTimeout = setTimeout(() => {
          // Simulate error at phase 2 (building) if simulateError is true
          if (simulateError && phase === 1) {
            setHasError(true);
            onError?.();
            return;
          }
          setCurrentPhase(phase + 1);
          advancePhase(phase + 1);
        }, phaseTimings[phase]);
      } else {
        // Final phase - generate itinerary and call onComplete
        phaseTimeout = setTimeout(() => {
          // Generate mock itinerary based on form data
          const generatedItinerary = generateItinerary({
            location,
            duration,
            vibes,
            groupTypes,
            budget,
          });
          onComplete(generatedItinerary);
        }, 1500);
      }
    };

    // Start phase progression
    advancePhase(0);

    // Add found items periodically during first two phases
    let itemIndex = 0;
    itemInterval = setInterval(() => {
      if (itemIndex < mockFoundItems.length && currentPhase < 2) {
        setFoundItems((prev) => [...prev, mockFoundItems[itemIndex]]);
        itemIndex++;
      }
    }, 1500);

    return () => {
      clearTimeout(phaseTimeout);
      clearInterval(itemInterval);
    };
  }, [onComplete]);

  const currentPhaseData = phases[currentPhase];

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "restaurant":
      case "food market":
        return Utensils;
      case "cafe":
        return Coffee;
      case "bar":
      case "nightlife":
        return Utensils;
      default:
        return Camera;
    }
  };

  const PlatformIcon = ({ platform }: { platform: "instagram" | "tiktok" }) => {
    return platform === "instagram" ? (
      <Instagram className="h-3 w-3 text-white" />
    ) : (
      <TikTokIcon className="h-3 w-3 text-white" />
    );
  };

  // Show error state with creator recommendations
  if (hasError) {
    const handleRetry = () => {
      setHasError(false);
      setCurrentPhase(0);
      setFoundItems([]);
      setCreatorPicks([]);
    };

    return (
      <div className="py-6 space-y-6">
        {/* Error message */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
              <MapPin className="h-6 w-6 text-destructive" />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-foreground">Generation failed</h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            We couldn't generate your itinerary. This might be a temporary issue, or you could try different options.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={handleRetry} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Try Again
          </Button>
          {onModify && (
            <Button variant="outline" onClick={onModify} className="gap-2 bg-transparent">
              <PenLine className="h-4 w-4" />
              Modify Trip
            </Button>
          )}
        </div>

        {/* Creator picks */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">
              {isLocationMatch
                ? `Creator picks for ${location}`
                : "Trending creator tips"}
            </h4>
            {!isLocationMatch && location && (
              <span className="text-xs text-muted-foreground">
                No specific picks for {location} yet
              </span>
            )}
          </div>
          
          <div className="space-y-2">
            {creatorPicks.map((pick) => {
              const Icon = getCategoryIcon(pick.category);
              return (
                <div
                  key={pick.id}
                  className="w-full flex items-start gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{pick.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{pick.description}</p>
                    {/* Creator attribution */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="relative">
                        <div className="h-5 w-5 rounded-full bg-secondary overflow-hidden">
                          <img
                            src={pick.creator.avatar || "/placeholder.svg"}
                            alt={pick.creator.displayName}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div
                          className={cn(
                            "absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full",
                            pick.creator.platform === "instagram"
                              ? "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
                              : "bg-black"
                          )}
                        >
                          <PlatformIcon platform={pick.creator.platform} />
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {pick.creator.username}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {location || "your destination"}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4">
      {/* Main animation */}
      <div className="flex flex-col items-center text-center space-y-4">
        <motion.div
          key={currentPhase}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn(
            "flex h-20 w-20 items-center justify-center rounded-full",
            currentPhase === phases.length - 1
              ? "bg-primary/20"
              : "bg-secondary"
          )}
        >
          {currentPhase < phases.length - 1 ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Sparkles className="h-8 w-8 text-primary" />
            </motion.div>
          ) : (
            <CheckCircle2 className="h-10 w-10 text-primary" />
          )}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPhaseData.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <h3 className="text-lg font-semibold text-foreground">
              {currentPhaseData.label}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {currentPhaseData.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Phase progress */}
      <div className="space-y-2">
        {phases.map((phase, index) => {
          const isComplete = index < currentPhase;
          const isCurrent = index === currentPhase;

          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg transition-colors",
                isComplete && "bg-primary/10",
                isCurrent && "bg-secondary",
                !isComplete && !isCurrent && "opacity-50"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  isComplete
                    ? "bg-primary text-primary-foreground"
                    : isCurrent
                    ? "bg-primary/20 text-primary"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {isComplete ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <phase.icon className="h-4 w-4" />
                )}
              </div>
              <div className="flex-1">
                <p
                  className={cn(
                    "text-sm font-medium",
                    isComplete || isCurrent
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {phase.label}
                </p>
                {isCurrent && phase.sources && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="flex items-center gap-3 mt-2"
                  >
                    {phase.sources.map((source, i) => (
                      <motion.div
                        key={source.label}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.2 }}
                        className="flex items-center gap-1 text-xs text-muted-foreground"
                      >
                        <source.icon className="h-3 w-3" />
                        <span>{source.label}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </div>
              {isCurrent && !isComplete && index < phases.length - 1 && (
                <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Found items feed */}
      {foundItems.length > 0 && currentPhase < 3 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">Live findings:</p>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            <AnimatePresence>
              {foundItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs text-foreground bg-secondary/50 rounded px-2 py-1"
                >
                  {item}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Location badge */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-sm text-muted-foreground">
          <Map className="h-3.5 w-3.5" />
          Generating itinerary for {location || "your destination"}
        </div>
      </div>
    </div>
  );
}
