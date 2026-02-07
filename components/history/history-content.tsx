"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  History,
  MapPin,
  Calendar,
  Users,
  ChevronRight,
  Trash2,
  Search,
  Filter,
  Clock,
  Sparkles,
  CheckCircle2,
  Circle,
  Plus,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type ItineraryHistory = {
  id: string;
  destination: string;
  dates: string;
  groupType: string;
  vibes: string[];
  activityCount: number;
  createdAt: string;
  totalDuration: string;
  completed: boolean;
  completedAt?: string;
};

// Mock history data - in production this would come from a database
const mockHistory: ItineraryHistory[] = [
  {
    id: "1",
    destination: "Tokyo, Japan",
    dates: "Mar 15-22, 2026",
    groupType: "Solo",
    vibes: ["Foodie", "Cultural", "Nightlife"],
    activityCount: 18,
    createdAt: "2026-01-25T10:30:00Z",
    totalDuration: "7 days",
    completed: false,
  },
  {
    id: "2",
    destination: "Barcelona, Spain",
    dates: "Apr 5-10, 2026",
    groupType: "Couple",
    vibes: ["Romantic", "Beach", "Art"],
    activityCount: 12,
    createdAt: "2026-01-20T14:15:00Z",
    totalDuration: "5 days",
    completed: false,
  },
  {
    id: "3",
    destination: "New York City, USA",
    dates: "Feb 1-4, 2026",
    groupType: "Friends",
    vibes: ["Nightlife", "Foodie", "Shopping"],
    activityCount: 15,
    createdAt: "2026-01-15T09:00:00Z",
    totalDuration: "3 days",
    completed: true,
    completedAt: "2026-02-05T18:00:00Z",
  },
  {
    id: "4",
    destination: "Bali, Indonesia",
    dates: "May 10-20, 2026",
    groupType: "Family",
    vibes: ["Relaxing", "Nature", "Adventure"],
    activityCount: 22,
    createdAt: "2026-01-10T16:45:00Z",
    totalDuration: "10 days",
    completed: false,
  },
  {
    id: "5",
    destination: "Paris, France",
    dates: "Jun 1-7, 2026",
    groupType: "Couple",
    vibes: ["Romantic", "Cultural", "Foodie"],
    activityCount: 14,
    createdAt: "2026-01-05T11:20:00Z",
    totalDuration: "6 days",
    completed: true,
    completedAt: "2026-01-20T12:00:00Z",
  },
];

export function HistoryContent() {
  const router = useRouter();
  const [history, setHistory] = useState<ItineraryHistory[]>(mockHistory);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string | null>(null);

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.vibes.some((v) => v.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = !filterType || item.groupType === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id: string) => {
    setHistory(history.filter((item) => item.id !== id));
  };

  const handleToggleCompleted = (id: string) => {
    setHistory(
      history.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
              completedAt: !item.completed ? new Date().toISOString() : undefined,
            }
          : item
      )
    );
  };

  const handleView = (id: string) => {
    router.push(`/itinerary?id=${id}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const groupTypes = [...new Set(history.map((h) => h.groupType))];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Trip History</h1>
          <p className="text-muted-foreground">
            Review and revisit your past itinerary generations
          </p>
        </div>
        <Button onClick={() => router.push("/plan")} className="gap-2 shrink-0">
          <Plus className="h-4 w-4" />
          Plan Trip
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search destinations or vibes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-secondary border-border"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              {filterType || "All Trips"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setFilterType(null)}>
              All Trips
            </DropdownMenuItem>
            {groupTypes.map((type) => (
              <DropdownMenuItem key={type} onClick={() => setFilterType(type)}>
                {type}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* History List */}
      {filteredHistory.length === 0 ? (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <History className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">No trips found</h3>
            <p className="mt-1 text-center text-sm text-muted-foreground max-w-sm">
              {searchQuery || filterType
                ? "Try adjusting your search or filters"
                : "Start planning your first trip to see it here"}
            </p>
            <Button className="mt-6" onClick={() => router.push("/plan")}>
              <Sparkles className="mr-2 h-4 w-4" />
              Plan a Trip
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredHistory.map((item) => (
            <Card
              key={item.id}
              className="border-border bg-card transition-all hover:border-primary/30 cursor-pointer group"
              onClick={() => handleView(item.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-foreground truncate">
                        {item.destination}
                      </h3>
                      <Badge variant="secondary" className="text-xs">
                        {item.groupType}
                      </Badge>
                      {item.completed && (
                        <Badge className="text-xs bg-primary/20 text-primary border-0">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.dates}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {item.totalDuration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.activityCount} activities
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.vibes.map((vibe) => (
                        <Badge
                          key={vibe}
                          variant="outline"
                          className="text-xs bg-primary/5 border-primary/20 text-primary"
                        >
                          {vibe}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground hidden sm:block">
                      {formatDate(item.createdAt)}
                    </span>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={(e) => e.stopPropagation()}
                          title={item.completed ? "Mark as not completed" : "Mark as completed"}
                        >
                          {item.completed ? (
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                          ) : (
                            <Circle className="h-4 w-4 text-muted-foreground hover:text-primary" />
                          )}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            {item.completed ? "Mark trip as not completed?" : "Mark trip as completed?"}
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            {item.completed
                              ? `This will remove the completed status from your ${item.destination} trip.`
                              : `Confirm that you actually completed your trip to ${item.destination}. This helps you track your travel history.`}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleCompleted(item.id);
                            }}
                          >
                            {item.completed ? "Mark Incomplete" : "Yes, I completed it"}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete this trip?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete your itinerary for {item.destination}.
                            This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(item.id);
                            }}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>

                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Stats Footer */}
      {history.length > 0 && (
        <div className="flex items-center justify-center gap-6 pt-4 border-t border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{history.length}</p>
            <p className="text-xs text-muted-foreground">Total Trips</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">
              {history.filter((h) => h.completed).length}
            </p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {history.reduce((acc, h) => acc + h.activityCount, 0)}
            </p>
            <p className="text-xs text-muted-foreground">Activities Planned</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {[...new Set(history.map((h) => h.destination.split(",")[1]?.trim()))].filter(Boolean).length}
            </p>
            <p className="text-xs text-muted-foreground">Countries</p>
          </div>
        </div>
      )}
    </div>
  );
}
