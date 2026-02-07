"use client";

import { useState } from "react";
import {
  Users,
  Search,
  Plus,
  Instagram,
  Star,
  MapPin,
  Trash2,
  ExternalLink,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import Image from "next/image";

// TikTok icon component
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export type CreatorSpot = {
  id: string;
  name: string;
  category: string;
  location: string;
};

export type Creator = {
  id: string;
  username: string;
  displayName: string;
  platform: "instagram" | "tiktok";
  avatar: string;
  followers: string;
  specialties: string[];
  regions: string[];
  isFavorite: boolean;
  recentRecommendations: number;
  bio: string;
  topPicks?: CreatorSpot[];
};

// Mock creator data
const mockCreators: Creator[] = [
  {
    id: "1",
    username: "@foodieexplorer",
    displayName: "Sarah Chen",
    platform: "instagram",
    avatar: "/placeholder.svg?height=80&width=80",
    followers: "1.2M",
    specialties: ["Food", "Hidden Gems", "Budget Eats"],
    regions: ["NYC", "Tokyo", "Bangkok"],
    isFavorite: true,
    recentRecommendations: 24,
    bio: "Finding the best local eats around the world. No tourist traps!",
    topPicks: [
      { id: "1a", name: "Russ & Daughters Cafe", category: "Restaurant", location: "NYC" },
      { id: "1b", name: "Tsukiji Outer Market", category: "Market", location: "Tokyo" },
      { id: "1c", name: "Jay Fai", category: "Street Food", location: "Bangkok" },
    ],
  },
  {
    id: "2",
    username: "@wanderlust.mike",
    displayName: "Mike Thompson",
    platform: "tiktok",
    avatar: "/placeholder.svg?height=80&width=80",
    followers: "850K",
    specialties: ["Adventure", "Nature", "Photography Spots"],
    regions: ["Europe", "South America", "New Zealand"],
    isFavorite: true,
    recentRecommendations: 18,
    bio: "Adventure photographer sharing secret spots and epic views.",
    topPicks: [
      { id: "2a", name: "Trolltunga Hike", category: "Adventure", location: "Norway" },
      { id: "2b", name: "Rainbow Mountain", category: "Nature", location: "Peru" },
      { id: "2c", name: "Milford Sound", category: "Photography", location: "New Zealand" },
    ],
  },
  {
    id: "3",
    username: "@localvibes.nyc",
    displayName: "NYC Local Vibes",
    platform: "instagram",
    avatar: "/placeholder.svg?height=80&width=80",
    followers: "340K",
    specialties: ["Nightlife", "Rooftops", "Cocktail Bars"],
    regions: ["NYC", "Brooklyn", "Queens"],
    isFavorite: false,
    recentRecommendations: 31,
    bio: "Your guide to NYC nightlife. Best bars, clubs, and rooftops.",
    topPicks: [
      { id: "3a", name: "Please Don't Tell", category: "Speakeasy", location: "East Village" },
      { id: "3b", name: "Westlight Rooftop", category: "Rooftop Bar", location: "Brooklyn" },
      { id: "3c", name: "Attaboy", category: "Cocktail Bar", location: "Lower East Side" },
    ],
  },
  {
    id: "4",
    username: "@travelwithanna",
    displayName: "Anna Rodriguez",
    platform: "tiktok",
    avatar: "/placeholder.svg?height=80&width=80",
    followers: "2.1M",
    specialties: ["Luxury", "Romantic", "Boutique Hotels"],
    regions: ["Paris", "Italy", "Maldives"],
    isFavorite: true,
    recentRecommendations: 15,
    bio: "Luxury travel and romantic getaways. Living my best life.",
    topPicks: [
      { id: "4a", name: "Le Comptoir du Panthéon", category: "Cafe", location: "Paris" },
      { id: "4b", name: "Positano Sunset Point", category: "Viewpoint", location: "Amalfi Coast" },
      { id: "4c", name: "Soneva Fushi", category: "Resort", location: "Maldives" },
    ],
  },
  {
    id: "5",
    username: "@streetfood.king",
    displayName: "Marcus Lee",
    platform: "tiktok",
    avatar: "/placeholder.svg?height=80&width=80",
    followers: "560K",
    specialties: ["Street Food", "Markets", "Local Cuisine"],
    regions: ["Southeast Asia", "Mexico", "India"],
    isFavorite: false,
    recentRecommendations: 42,
    bio: "If it's on the street, I'm eating it. Street food adventures.",
    topPicks: [
      { id: "5a", name: "Golden Gai", category: "Nightlife", location: "Tokyo" },
      { id: "5b", name: "Chatuchak Market", category: "Market", location: "Bangkok" },
      { id: "5c", name: "Mercado de San Juan", category: "Market", location: "Mexico City" },
    ],
  },
  {
    id: "6",
    username: "@artsy.travels",
    displayName: "Elena Volkov",
    platform: "instagram",
    avatar: "/placeholder.svg?height=80&width=80",
    followers: "180K",
    specialties: ["Art", "Museums", "Architecture"],
    regions: ["Europe", "NYC", "Japan"],
    isFavorite: false,
    recentRecommendations: 12,
    bio: "Art historian exploring museums and architecture worldwide.",
    topPicks: [
      { id: "6a", name: "Museo Reina Sofía", category: "Museum", location: "Madrid" },
      { id: "6b", name: "The Met Cloisters", category: "Museum", location: "NYC" },
      { id: "6c", name: "teamLab Borderless", category: "Art", location: "Tokyo" },
    ],
  },
];

// Mock suggested creators (for discovery)
const suggestedCreators: Creator[] = [
  {
    id: "s1",
    username: "@hiddentokyo",
    displayName: "Tokyo Secrets",
    platform: "instagram",
    avatar: "/placeholder.svg?height=80&width=80",
    followers: "420K",
    specialties: ["Japan", "Hidden Gems", "Traditional"],
    regions: ["Tokyo", "Kyoto", "Osaka"],
    isFavorite: false,
    recentRecommendations: 28,
    bio: "Uncovering Tokyo's best kept secrets for 10 years.",
    topPicks: [
      { id: "s1a", name: "Omoide Yokocho", category: "Food Alley", location: "Shinjuku" },
      { id: "s1b", name: "Yanaka Ginza", category: "Neighborhood", location: "Tokyo" },
    ],
  },
  {
    id: "s2",
    username: "@budget.backpacker",
    displayName: "Budget Backpacker",
    platform: "tiktok",
    avatar: "/placeholder.svg?height=80&width=80",
    followers: "890K",
    specialties: ["Budget", "Hostels", "Backpacking"],
    regions: ["Global"],
    isFavorite: false,
    recentRecommendations: 56,
    bio: "Traveling the world on $50/day. It's possible!",
    topPicks: [
      { id: "s2a", name: "Free Walking Tours", category: "Experience", location: "Worldwide" },
      { id: "s2b", name: "Local Markets", category: "Food", location: "Worldwide" },
    ],
  },
];

export function CreatorsContent() {
  const [creators, setCreators] = useState<Creator[]>(mockCreators);
  const [searchQuery, setSearchQuery] = useState("");
  const [platformFilter, setPlatformFilter] = useState<"all" | "instagram" | "tiktok">("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newCreatorUsername, setNewCreatorUsername] = useState("");
  const [newCreatorPlatform, setNewCreatorPlatform] = useState<"instagram" | "tiktok">("instagram");

  const favoriteCreators = creators.filter((c) => c.isFavorite);
  const allCreators = creators;

  const filteredCreators = (list: Creator[]) => {
    return list.filter((creator) => {
      const matchesSearch =
        creator.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        creator.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        creator.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesPlatform = platformFilter === "all" || creator.platform === platformFilter;
      return matchesSearch && matchesPlatform;
    });
  };

  const toggleFavorite = (id: string) => {
    setCreators(
      creators.map((c) => (c.id === id ? { ...c, isFavorite: !c.isFavorite } : c))
    );
  };

  const removeCreator = (id: string) => {
    setCreators(creators.filter((c) => c.id !== id));
  };

  const addCreator = () => {
    if (!newCreatorUsername.trim()) return;

    const newCreator: Creator = {
      id: `new-${Date.now()}`,
      username: newCreatorUsername.startsWith("@") ? newCreatorUsername : `@${newCreatorUsername}`,
      displayName: newCreatorUsername.replace("@", "").split(".").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
      platform: newCreatorPlatform,
      avatar: "/placeholder.svg?height=80&width=80",
      followers: "—",
      specialties: ["Travel"],
      regions: ["Unknown"],
      isFavorite: false,
      recentRecommendations: 0,
      bio: "Content will be analyzed after adding.",
    };

    setCreators([newCreator, ...creators]);
    setNewCreatorUsername("");
    setIsAddDialogOpen(false);
  };

  const addSuggestedCreator = (creator: Creator) => {
    if (!creators.find((c) => c.id === creator.id)) {
      setCreators([creator, ...creators]);
    }
  };

  const PlatformIcon = ({ platform }: { platform: "instagram" | "tiktok" }) => {
    return platform === "instagram" ? (
      <Instagram className="h-4 w-4" />
    ) : (
      <TikTokIcon className="h-4 w-4" />
    );
  };

  const CreatorCard = ({ creator, showRemove = false }: { creator: Creator; showRemove?: boolean }) => (
    <Card className="border-border bg-card hover:border-primary/30 transition-all">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="relative">
            <Image
              src={creator.avatar || "/placeholder.svg"}
              alt={creator.displayName}
              width={48}
              height={48}
              className="rounded-full bg-secondary"
            />
            <div
              className={cn(
                "absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full",
                creator.platform === "instagram"
                  ? "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
                  : "bg-black"
              )}
            >
              <PlatformIcon platform={creator.platform} />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-foreground truncate">{creator.displayName}</h3>
              {creator.isFavorite && <Star className="h-3.5 w-3.5 fill-primary text-primary" />}
            </div>
            <p className="text-sm text-muted-foreground truncate">{creator.username}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{creator.followers} followers</p>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => toggleFavorite(creator.id)}
            >
              <Star
                className={cn(
                  "h-4 w-4",
                  creator.isFavorite ? "fill-primary text-primary" : "text-muted-foreground"
                )}
              />
            </Button>
            {showRemove && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={() => removeCreator(creator.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <p className="mt-3 text-xs text-muted-foreground line-clamp-2">{creator.bio}</p>

        <div className="mt-3 flex flex-wrap gap-1">
          {creator.specialties.slice(0, 3).map((specialty) => (
            <Badge key={specialty} variant="secondary" className="text-[10px]">
              {specialty}
            </Badge>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{creator.regions.slice(0, 2).join(", ")}</span>
          </div>
          <span>{creator.recentRecommendations} recommendations</span>
        </div>

        {/* Top Picks */}
        {creator.topPicks && creator.topPicks.length > 0 && (
          <div className="mt-4 pt-3 border-t border-border">
            <p className="text-xs font-medium text-muted-foreground mb-2">Top Picks</p>
            <div className="space-y-1.5">
              {creator.topPicks.slice(0, 3).map((pick) => (
                <div
                  key={pick.id}
                  className="flex items-center justify-between text-xs p-2 rounded-md bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
                >
                  <div className="flex-1 min-w-0">
                    <span className="font-medium text-foreground truncate block">{pick.name}</span>
                    <span className="text-muted-foreground">{pick.category}</span>
                  </div>
                  <span className="text-muted-foreground shrink-0 ml-2">{pick.location}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            Content Creators
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Follow your favorite travel creators for personalized recommendations
          </p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Creator
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add a Creator</DialogTitle>
              <DialogDescription>
                Enter their username and we'll start analyzing their content for recommendations.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Platform</Label>
                <Select
                  value={newCreatorPlatform}
                  onValueChange={(v) => setNewCreatorPlatform(v as "instagram" | "tiktok")}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="instagram">
                      <div className="flex items-center gap-2">
                        <Instagram className="h-4 w-4" />
                        Instagram
                      </div>
                    </SelectItem>
                    <SelectItem value="tiktok">
                      <div className="flex items-center gap-2">
                        <TikTokIcon className="h-4 w-4" />
                        TikTok
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Username</Label>
                <Input
                  placeholder="@username"
                  value={newCreatorUsername}
                  onChange={(e) => setNewCreatorUsername(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="bg-transparent">
                Cancel
              </Button>
              <Button onClick={addCreator}>Add Creator</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search creators by name or specialty..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select
          value={platformFilter}
          onValueChange={(v) => setPlatformFilter(v as "all" | "instagram" | "tiktok")}
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Platforms</SelectItem>
            <SelectItem value="instagram">Instagram</SelectItem>
            <SelectItem value="tiktok">TikTok</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="favorites" className="space-y-4">
        <TabsList className="bg-secondary">
          <TabsTrigger value="favorites" className="gap-1.5">
            <Star className="h-3.5 w-3.5" />
            Favorites ({favoriteCreators.length})
          </TabsTrigger>
          <TabsTrigger value="all" className="gap-1.5">
            <Users className="h-3.5 w-3.5" />
            All ({allCreators.length})
          </TabsTrigger>
          <TabsTrigger value="discover" className="gap-1.5">
            <Search className="h-3.5 w-3.5" />
            Discover
          </TabsTrigger>
        </TabsList>

        <TabsContent value="favorites" className="space-y-4">
          {filteredCreators(favoriteCreators).length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCreators(favoriteCreators).map((creator) => (
                <CreatorCard key={creator.id} creator={creator} showRemove />
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Star className="h-12 w-12 text-muted-foreground/30" />
                <h3 className="mt-4 font-medium text-foreground">No favorites yet</h3>
                <p className="mt-1 text-sm text-muted-foreground text-center max-w-sm">
                  Star your favorite creators to get personalized recommendations based on their content.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {filteredCreators(allCreators).length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCreators(allCreators).map((creator) => (
                <CreatorCard key={creator.id} creator={creator} showRemove />
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Users className="h-12 w-12 text-muted-foreground/30" />
                <h3 className="mt-4 font-medium text-foreground">No creators found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search or filters.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="discover" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Suggested for You</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestedCreators.map((creator) => {
                const isAdded = creators.some((c) => c.id === creator.id);
                return (
                  <div
                    key={creator.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
                  >
                    <div className="relative">
                      <Image
                        src={creator.avatar || "/placeholder.svg"}
                        alt={creator.displayName}
                        width={40}
                        height={40}
                        className="rounded-full bg-secondary"
                      />
                      <div
                        className={cn(
                          "absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full",
                          creator.platform === "instagram"
                            ? "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
                            : "bg-black"
                        )}
                      >
                        <PlatformIcon platform={creator.platform} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-foreground truncate">
                        {creator.displayName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">{creator.username}</p>
                    </div>
                    <Button
                      size="sm"
                      variant={isAdded ? "secondary" : "default"}
                      className="gap-1"
                      onClick={() => addSuggestedCreator(creator)}
                      disabled={isAdded}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          Add
                        </>
                      )}
                    </Button>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium">
                  1
                </div>
                <p>Add your favorite travel creators from Instagram or TikTok</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium">
                  2
                </div>
                <p>We analyze their content to find places they recommend</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium">
                  3
                </div>
                <p>Get personalized itineraries based on creators you trust</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-medium">
                  4
                </div>
                <p>See which creator recommended each spot in your itinerary</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Stats */}
      {creators.length > 0 && (
        <div className="flex items-center justify-center gap-6 pt-4 border-t border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{creators.length}</p>
            <p className="text-xs text-muted-foreground">Creators</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{favoriteCreators.length}</p>
            <p className="text-xs text-muted-foreground">Favorites</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {creators.reduce((acc, c) => acc + c.recentRecommendations, 0)}
            </p>
            <p className="text-xs text-muted-foreground">Recommendations</p>
          </div>
        </div>
      )}
    </div>
  );
}
