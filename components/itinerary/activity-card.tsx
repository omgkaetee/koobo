"use client";

import { useState } from "react";
import {
  Utensils,
  Wine,
  Camera,
  CalendarDays,
  Clock,
  MapPin,
  Bookmark,
  RefreshCw,
  Youtube,
  Globe,
  MessageCircle,
  Shield,
  Instagram,
  Sparkles,
  Star,
  ExternalLink,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

// TikTok icon component
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export type CreatorAttribution = {
  id: string;
  username: string;
  displayName: string;
  platform: "instagram" | "tiktok";
  avatar: string;
  postUrl?: string;
};

export type ReplacementOption = {
  id: number;
  title: string;
  category: "food" | "drinks" | "sightseeing" | "event" | "shopping";
  description: string;
  source: "ai" | "creator";
  creator?: CreatorAttribution;
  authenticity: number;
  duration: string;
  distance: string;
};

type Props = {
  id: number;
  time: string;
  title: string;
  category: "food" | "drinks" | "sightseeing" | "event" | "shopping";
  description: string;
  source: string;
  authenticity: number;
  duration: string;
  distance: string;
  isSelected?: boolean;
  onSelect?: () => void;
  creator?: CreatorAttribution;
  onReplace?: (replacement: ReplacementOption) => void;
};

const categoryConfig = {
  food: { icon: Utensils, color: "text-green-400", bg: "bg-green-400/10" },
  drinks: { icon: Wine, color: "text-amber-400", bg: "bg-amber-400/10" },
  sightseeing: { icon: Camera, color: "text-blue-400", bg: "bg-blue-400/10" },
  event: { icon: CalendarDays, color: "text-pink-400", bg: "bg-pink-400/10" },
  shopping: { icon: Utensils, color: "text-purple-400", bg: "bg-purple-400/10" },
};

const sourceConfig = {
  blog: { icon: Globe, label: "Blog" },
  youtube: { icon: Youtube, label: "YouTube" },
  social: { icon: MessageCircle, label: "Social" },
};

// Mock replacement options - initial batch
const getInitialReplacements = (category: string): ReplacementOption[] => [
  {
    id: 100,
    title: category === "food" ? "Joe's Pizza" : "Central Park Walk",
    category: category as ReplacementOption["category"],
    description: "AI-recommended alternative based on your preferences and travel style.",
    source: "ai",
    authenticity: 88,
    duration: "45 min",
    distance: "10 min walk",
  },
  {
    id: 101,
    title: category === "food" ? "L'Artusi" : "Brooklyn Bridge Sunset",
    category: category as ReplacementOption["category"],
    description: "Highly recommended by @foodieexplorer for its authentic atmosphere.",
    source: "creator",
    creator: {
      id: "1",
      username: "@foodieexplorer",
      displayName: "Sarah Chen",
      platform: "instagram",
      avatar: "/placeholder.svg?height=32&width=32",
      postUrl: "https://instagram.com/p/example",
    },
    authenticity: 95,
    duration: "1 hour",
    distance: "15 min subway",
  },
  {
    id: 102,
    title: category === "food" ? "Ramen Lab" : "DUMBO Views",
    category: category as ReplacementOption["category"],
    description: "Featured in multiple TikTok videos by @wanderlust.mike.",
    source: "creator",
    creator: {
      id: "2",
      username: "@wanderlust.mike",
      displayName: "Mike Thompson",
      platform: "tiktok",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    authenticity: 91,
    duration: "30 min",
    distance: "5 min walk",
  },
];

// Additional mock options for "load more"
const getMoreReplacements = (category: string, batchIndex: number): ReplacementOption[] => {
  const batches: ReplacementOption[][] = [
    [
      {
        id: 200 + batchIndex * 10,
        title: category === "food" ? "Katz's Delicatessen" : "The Met Rooftop",
        category: category as ReplacementOption["category"],
        description: "A New York institution since 1888. Famous for their pastrami sandwiches.",
        source: "ai",
        authenticity: 94,
        duration: "1 hour",
        distance: "12 min walk",
      },
      {
        id: 201 + batchIndex * 10,
        title: category === "food" ? "Di Fara Pizza" : "Governors Island",
        category: category as ReplacementOption["category"],
        description: "Featured in @nycfoodtours latest reel as a must-visit spot.",
        source: "creator",
        creator: {
          id: "3",
          username: "@nycfoodtours",
          displayName: "NYC Food Tours",
          platform: "instagram",
          avatar: "/placeholder.svg?height=32&width=32",
        },
        authenticity: 92,
        duration: "1.5 hours",
        distance: "25 min subway",
      },
    ],
    [
      {
        id: 202 + batchIndex * 10,
        title: category === "food" ? "Marea" : "Little Island",
        category: category as ReplacementOption["category"],
        description: "Upscale Italian with incredible pasta. Perfect for a special occasion.",
        source: "ai",
        authenticity: 89,
        duration: "2 hours",
        distance: "10 min taxi",
      },
      {
        id: 203 + batchIndex * 10,
        title: category === "food" ? "Los Tacos No.1" : "Edge Hudson Yards",
        category: category as ReplacementOption["category"],
        description: "Viral TikTok taco spot with authentic Mexico City flavors.",
        source: "creator",
        creator: {
          id: "4",
          username: "@tacoking.nyc",
          displayName: "Taco King NYC",
          platform: "tiktok",
          avatar: "/placeholder.svg?height=32&width=32",
        },
        authenticity: 90,
        duration: "30 min",
        distance: "8 min walk",
      },
    ],
    [
      {
        id: 204 + batchIndex * 10,
        title: category === "food" ? "Shake Shack Madison Square" : "Roosevelt Island Tram",
        category: category as ReplacementOption["category"],
        description: "The original location where it all started. Classic NYC experience.",
        source: "ai",
        authenticity: 85,
        duration: "45 min",
        distance: "5 min walk",
      },
    ],
  ];
  
  return batches[batchIndex % batches.length] || [];
};

// Mock replacement options - get replacements based on category and title
const getMockReplacements = (category: string, title: string): ReplacementOption[] => {
  const initialReplacements = getInitialReplacements(category);
  const moreReplacements = getMoreReplacements(category, 0); // Assuming batchIndex 0 for simplicity
  return [...initialReplacements, ...moreReplacements];
};

export function ActivityCard({
  title,
  category,
  description,
  source,
  authenticity,
  duration,
  distance,
  isSelected,
  onSelect,
  creator,
  onReplace,
}: Props) {
  const [isReplaceDialogOpen, setIsReplaceDialogOpen] = useState(false);
  const [filterSource, setFilterSource] = useState<"all" | "ai" | "creator">("all");
  const [replacements, setReplacements] = useState<ReplacementOption[]>([]);
  const [loadMoreCount, setLoadMoreCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  const { icon: CategoryIcon, color, bg } = categoryConfig[category];
  const { icon: SourceIcon, label: sourceLabel } =
    sourceConfig[source as keyof typeof sourceConfig] || sourceConfig.blog;
  
  const filteredReplacements = replacements.filter(
    (r) => filterSource === "all" || r.source === filterSource
  );

  // Initialize replacements when dialog opens
  const handleOpenChange = (open: boolean) => {
    setIsReplaceDialogOpen(open);
    if (open && replacements.length === 0) {
      setReplacements(getInitialReplacements(category));
      setLoadMoreCount(0);
      setHasMore(true);
    }
  };

  // Load more replacements
  const handleLoadMore = async () => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    const moreOptions = getMoreReplacements(category, loadMoreCount);
    if (moreOptions.length === 0) {
      setHasMore(false);
    } else {
      setReplacements((prev) => [...prev, ...moreOptions]);
      setLoadMoreCount((prev) => prev + 1);
      // Stop after 3 batches for demo
      if (loadMoreCount >= 2) {
        setHasMore(false);
      }
    }
    setIsLoading(false);
  };

  const handleReplace = (replacement: ReplacementOption) => {
    onReplace?.(replacement);
    setIsReplaceDialogOpen(false);
    // Reset state for next time
    setReplacements([]);
    setLoadMoreCount(0);
    setHasMore(true);
  };

  return (
    <Card 
      className={cn(
        "border-border bg-card transition-all hover:border-primary/30 cursor-pointer",
        isSelected && "border-primary ring-1 ring-primary bg-primary/5"
      )}
      onClick={onSelect}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${bg}`}>
              <CategoryIcon className={`h-5 w-5 ${color}`} />
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-foreground">{title}</h3>
              <Badge variant="secondary" className="text-xs capitalize">
                {category}
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">{authenticity}%</span>
          </div>
        </div>

        <p className="mt-3 text-sm text-muted-foreground">{description}</p>

        {/* Creator Attribution */}
        {creator && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-secondary/50 p-2">
            <div className="relative">
              <Image
                src={creator.avatar || "/placeholder.svg"}
                alt={creator.displayName}
                width={24}
                height={24}
                className="rounded-full bg-secondary"
              />
              <div
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full",
                  creator.platform === "instagram"
                    ? "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
                    : "bg-black"
                )}
              >
                {creator.platform === "instagram" ? (
                  <Instagram className="h-2 w-2 text-white" />
                ) : (
                  <TikTokIcon className="h-2 w-2 text-white" />
                )}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground">
                Recommended by{" "}
                <span className="font-medium">{creator.displayName}</span>
              </p>
              <p className="text-[10px] text-muted-foreground">{creator.username}</p>
            </div>
            {creator.postUrl && (
              <Button variant="ghost" size="icon" className="h-6 w-6" asChild>
                <a href={creator.postUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <SourceIcon className="h-3.5 w-3.5" />
            <span>{sourceLabel}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            <span>{distance}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
          <Link href="/map">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs bg-transparent">
              <MapPin className="h-3.5 w-3.5" />
              View on Map
            </Button>
          </Link>
          <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
            <Bookmark className="h-3.5 w-3.5" />
            Save
          </Button>
          <Dialog open={isReplaceDialogOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
                <RefreshCw className="h-3.5 w-3.5" />
                Replace
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Replace Activity</DialogTitle>
                <DialogDescription>
                  Choose an alternative for "{title}"
                </DialogDescription>
              </DialogHeader>
              
              {/* Filter Tabs */}
              <div className="flex gap-2 border-b border-border pb-3">
                <Button
                  variant={filterSource === "all" ? "secondary" : "ghost"}
                  size="sm"
                  className="text-xs"
                  onClick={() => setFilterSource("all")}
                >
                  All
                </Button>
                <Button
                  variant={filterSource === "ai" ? "secondary" : "ghost"}
                  size="sm"
                  className="gap-1.5 text-xs"
                  onClick={() => setFilterSource("ai")}
                >
                  <Sparkles className="h-3 w-3" />
                  AI Choice
                </Button>
                <Button
                  variant={filterSource === "creator" ? "secondary" : "ghost"}
                  size="sm"
                  className="gap-1.5 text-xs"
                  onClick={() => setFilterSource("creator")}
                >
                  <Star className="h-3 w-3" />
                  From Creators
                </Button>
              </div>

              {/* Replacement Options */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {filteredReplacements.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">No {filterSource === "ai" ? "AI" : "creator"} recommendations found.</p>
                    <p className="text-xs mt-1">Try a different filter or load more options.</p>
                  </div>
                ) : (
                  filteredReplacements.map((replacement) => (
                    <button
                      key={replacement.id}
                      type="button"
                      className="w-full text-left p-3 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all"
                      onClick={() => handleReplace(replacement)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-medium text-foreground">{replacement.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {replacement.description}
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className={cn(
                            "shrink-0 text-[10px]",
                            replacement.source === "ai"
                              ? "bg-primary/10 text-primary border-primary/30"
                              : "bg-secondary"
                          )}
                        >
                          {replacement.source === "ai" ? (
                            <><Sparkles className="h-2.5 w-2.5 mr-1" />AI</>
                          ) : (
                            <><Star className="h-2.5 w-2.5 mr-1" />Creator</>
                          )}
                        </Badge>
                      </div>
                      
                      {replacement.creator && (
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-border">
                          <div className="relative">
                            <Image
                              src={replacement.creator.avatar || "/placeholder.svg"}
                              alt={replacement.creator.displayName}
                              width={20}
                              height={20}
                              className="rounded-full bg-secondary"
                            />
                            <div
                              className={cn(
                                "absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full",
                                replacement.creator.platform === "instagram"
                                  ? "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
                                  : "bg-black"
                              )}
                            >
                              {replacement.creator.platform === "instagram" ? (
                                <Instagram className="h-1.5 w-1.5 text-white" />
                              ) : (
                                <TikTokIcon className="h-1.5 w-1.5 text-white" />
                              )}
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {replacement.creator.username}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Shield className="h-3 w-3 text-primary" />
                          {replacement.authenticity}%
                        </span>
                        <span>{replacement.duration}</span>
                        <span>{replacement.distance}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 mt-2 bg-transparent"
                  onClick={handleLoadMore}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Finding more options...
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" />
                      Load more options
                    </>
                  )}
                </Button>
              )}

              {!hasMore && replacements.length > 0 && (
                <p className="text-xs text-center text-muted-foreground mt-2">
                  No more options available
                </p>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}
