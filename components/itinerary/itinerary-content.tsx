"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo } from "react";
import { ItineraryHeader } from "./itinerary-header";
import { ItineraryTimeline } from "./itinerary-timeline";
import { ItineraryList } from "./itinerary-list";
import { ItineraryRouteMap, type RouteStop } from "./itinerary-route-map";
import { ActiveItinerary } from "./active-itinerary";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type CreatorAttribution = {
  id: string;
  username: string;
  displayName: string;
  platform: "instagram" | "tiktok";
  avatar: string;
  postUrl?: string;
};

type Activity = {
  id: number;
  day: number;
  time: string;
  title: string;
  category: "food" | "drinks" | "sightseeing" | "event" | "shopping";
  description: string;
  source: string;
  authenticity: number;
  duration: string;
  durationMinutes: number;
  distance: string;
  lat: number;
  lng: number;
  creator?: CreatorAttribution;
};

type DayInfo = {
  day: number;
  date: string;
  label: string;
};

// Multi-day activity data with coordinates
const allActivities: Activity[] = [
  // Day 1 - Lower Manhattan & Downtown
  {
    id: 1,
    day: 1,
    time: "9:00 AM",
    title: "Russ & Daughters Cafe",
    category: "food",
    description: "Classic NYC Jewish deli known for their bagels and lox. A local favorite since 1914.",
    source: "blog",
    authenticity: 95,
    duration: "45 min",
    durationMinutes: 45,
    distance: "Start",
    lat: 40.7223,
    lng: -73.9878,
    creator: {
      id: "1",
      username: "@foodieexplorer",
      displayName: "Sarah Chen",
      platform: "instagram",
      avatar: "/placeholder.svg?height=32&width=32",
      postUrl: "https://instagram.com/p/example1",
    },
  },
  {
    id: 2,
    day: 1,
    time: "10:30 AM",
    title: "The Tenement Museum",
    category: "sightseeing",
    description: "Explore the lives of immigrants who lived in this Lower East Side tenement building.",
    source: "youtube",
    authenticity: 92,
    duration: "1.5 hours",
    durationMinutes: 90,
    distance: "5 min walk",
    lat: 40.7188,
    lng: -73.9901,
  },
  {
    id: 3,
    day: 1,
    time: "12:30 PM",
    title: "Xi'an Famous Foods",
    category: "food",
    description: "Hand-pulled noodles and cumin lamb burgers. Consistently recommended by food bloggers.",
    source: "social",
    authenticity: 88,
    duration: "30 min",
    durationMinutes: 30,
    distance: "10 min walk",
    lat: 40.7157,
    lng: -73.9974,
    creator: {
      id: "5",
      username: "@streetfood.king",
      displayName: "Marcus Lee",
      platform: "tiktok",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: 4,
    day: 1,
    time: "2:00 PM",
    title: "The High Line",
    category: "sightseeing",
    description: "Elevated park built on historic freight rail lines with art installations and city views.",
    source: "blog",
    authenticity: 90,
    duration: "1 hour",
    durationMinutes: 60,
    distance: "15 min subway",
    lat: 40.748,
    lng: -74.0048,
  },
  {
    id: 5,
    day: 1,
    time: "4:00 PM",
    title: "Please Don't Tell",
    category: "drinks",
    description: "Speakeasy hidden behind a phone booth in a hot dog shop. Reservations recommended.",
    source: "social",
    authenticity: 85,
    duration: "1 hour",
    durationMinutes: 60,
    distance: "20 min subway",
    lat: 40.7264,
    lng: -73.9844,
    creator: {
      id: "3",
      username: "@localvibes.nyc",
      displayName: "NYC Local Vibes",
      platform: "instagram",
      avatar: "/placeholder.svg?height=32&width=32",
      postUrl: "https://instagram.com/p/example2",
    },
  },
  {
    id: 6,
    day: 1,
    time: "6:30 PM",
    title: "Sleep No More",
    category: "event",
    description: "Immersive theater experience based on Macbeth. Wander through a 1930s hotel.",
    source: "blog",
    authenticity: 94,
    duration: "3 hours",
    durationMinutes: 180,
    distance: "10 min walk",
    lat: 40.7425,
    lng: -74.006,
  },
  // Day 2 - Midtown & Museums
  {
    id: 7,
    day: 2,
    time: "9:30 AM",
    title: "Levain Bakery",
    category: "food",
    description: "Famous for their giant, gooey chocolate chip cookies. A NYC institution.",
    source: "social",
    authenticity: 91,
    duration: "30 min",
    durationMinutes: 30,
    distance: "Start",
    lat: 40.7799,
    lng: -73.9805,
  },
  {
    id: 8,
    day: 2,
    time: "10:30 AM",
    title: "The Metropolitan Museum of Art",
    category: "sightseeing",
    description: "One of the world's largest art museums with over 2 million works spanning 5,000 years.",
    source: "blog",
    authenticity: 98,
    duration: "3 hours",
    durationMinutes: 180,
    distance: "15 min walk",
    lat: 40.7794,
    lng: -73.9632,
  },
  {
    id: 9,
    day: 2,
    time: "2:00 PM",
    title: "The Halal Guys",
    category: "food",
    description: "Iconic NYC street cart turned restaurant. Famous for their chicken and gyro platters.",
    source: "youtube",
    authenticity: 87,
    duration: "45 min",
    durationMinutes: 45,
    distance: "20 min subway",
    lat: 40.7616,
    lng: -73.9793,
  },
  {
    id: 10,
    day: 2,
    time: "4:00 PM",
    title: "Top of the Rock",
    category: "sightseeing",
    description: "Observation deck with stunning views of the Empire State Building and Central Park.",
    source: "blog",
    authenticity: 89,
    duration: "1.5 hours",
    durationMinutes: 90,
    distance: "5 min walk",
    lat: 40.7593,
    lng: -73.9794,
  },
  {
    id: 11,
    day: 2,
    time: "6:30 PM",
    title: "Grand Central Oyster Bar",
    category: "food",
    description: "Historic seafood restaurant in Grand Central Terminal since 1913.",
    source: "blog",
    authenticity: 93,
    duration: "1.5 hours",
    durationMinutes: 90,
    distance: "10 min walk",
    lat: 40.7527,
    lng: -73.9772,
  },
  {
    id: 12,
    day: 2,
    time: "8:30 PM",
    title: "Broadway Show",
    category: "event",
    description: "Catch a world-class theater performance in the heart of Times Square.",
    source: "social",
    authenticity: 95,
    duration: "2.5 hours",
    durationMinutes: 150,
    distance: "10 min walk",
    lat: 40.759,
    lng: -73.9845,
  },
  // Day 3 - Brooklyn
  {
    id: 13,
    day: 3,
    time: "9:00 AM",
    title: "Brooklyn Bridge Walk",
    category: "sightseeing",
    description: "Walk across the iconic Brooklyn Bridge for stunning Manhattan skyline views.",
    source: "blog",
    authenticity: 96,
    duration: "45 min",
    durationMinutes: 45,
    distance: "Start",
    lat: 40.7061,
    lng: -73.9969,
  },
  {
    id: 14,
    day: 3,
    time: "10:00 AM",
    title: "Juliana's Pizza",
    category: "food",
    description: "Coal-fired pizza from the original Grimaldi's founder. Best pizza in DUMBO.",
    source: "youtube",
    authenticity: 94,
    duration: "1 hour",
    durationMinutes: 60,
    distance: "5 min walk",
    lat: 40.7026,
    lng: -73.9934,
    creator: {
      id: "1",
      username: "@foodieexplorer",
      displayName: "Sarah Chen",
      platform: "instagram",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  },
  {
    id: 15,
    day: 3,
    time: "11:30 AM",
    title: "Brooklyn Flea Market",
    category: "shopping",
    description: "Vintage treasures, local crafts, and artisanal food vendors.",
    source: "social",
    authenticity: 88,
    duration: "1.5 hours",
    durationMinutes: 90,
    distance: "15 min walk",
    lat: 40.7033,
    lng: -73.9903,
  },
  {
    id: 16,
    day: 3,
    time: "1:30 PM",
    title: "Smorgasburg",
    category: "food",
    description: "Brooklyn's famous outdoor food market with 100+ local vendors.",
    source: "blog",
    authenticity: 90,
    duration: "1 hour",
    durationMinutes: 60,
    distance: "10 min walk",
    lat: 40.7215,
    lng: -73.9577,
  },
  {
    id: 17,
    day: 3,
    time: "3:00 PM",
    title: "Brooklyn Brewery",
    category: "drinks",
    description: "Tour and tastings at one of Brooklyn's pioneering craft breweries.",
    source: "social",
    authenticity: 86,
    duration: "1.5 hours",
    durationMinutes: 90,
    distance: "10 min walk",
    lat: 40.7217,
    lng: -73.9575,
  },
  {
    id: 18,
    day: 3,
    time: "5:00 PM",
    title: "Prospect Park",
    category: "sightseeing",
    description: "Brooklyn's answer to Central Park. Perfect for a sunset stroll.",
    source: "blog",
    authenticity: 92,
    duration: "1.5 hours",
    durationMinutes: 90,
    distance: "20 min subway",
    lat: 40.6602,
    lng: -73.969,
  },
  {
    id: 19,
    day: 3,
    time: "7:00 PM",
    title: "Peter Luger Steak House",
    category: "food",
    description: "Legendary steakhouse serving since 1887. Cash only, reservations essential.",
    source: "youtube",
    authenticity: 97,
    duration: "2 hours",
    durationMinutes: 120,
    distance: "15 min walk",
    lat: 40.7099,
    lng: -73.9624,
  },
];

// Day information
const days: DayInfo[] = [
  { day: 1, date: "Mar 15", label: "Lower Manhattan" },
  { day: 2, date: "Mar 16", label: "Midtown & Museums" },
  { day: 3, date: "Mar 17", label: "Brooklyn" },
];

const activities = allActivities; // Declare activities variable
const routeStops: RouteStop[] = allActivities.map(activity => ({
  id: activity.id,
  title: activity.title,
  category: activity.category,
  lat: activity.lat,
  lng: activity.lng,
  time: activity.time,
}));

export function ItineraryContent() {
  const searchParams = useSearchParams();
  const location = searchParams.get("location") || "New York City";
  const [view, setView] = useState<"timeline" | "list">("timeline");
  const [mode, setMode] = useState<"view" | "active">("view");
  const [showMap, setShowMap] = useState(true);
  const [selectedStopId, setSelectedStopId] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState(1);
  const [currentActivities, setCurrentActivities] = useState(allActivities);

  // Filter activities for the selected day
  const dayActivities = useMemo(() => {
    return currentActivities.filter((a) => a.day === selectedDay);
  }, [currentActivities, selectedDay]);

  // Convert day activities to ActiveItinerary format
  const activeDayActivities = useMemo(() => {
    return dayActivities.map((a) => ({
      ...a,
      durationMinutes: 60, // Default duration if not specified
    }));
  }, [dayActivities]);

  // Convert day activities to route stops
  const routeStops: RouteStop[] = useMemo(() => {
    return dayActivities.map((a) => ({
      id: a.id,
      title: a.title,
      category: a.category,
      lat: a.lat,
      lng: a.lng,
      time: a.time,
    }));
  }, [dayActivities]);

  const currentDayInfo = days.find((d) => d.day === selectedDay) || days[0];
  const totalDays = days.length;

  const goToPreviousDay = () => {
    if (selectedDay > 1) {
      setSelectedDay(selectedDay - 1);
      setSelectedStopId(null);
    }
  };

  const goToNextDay = () => {
    if (selectedDay < totalDays) {
      setSelectedDay(selectedDay + 1);
      setSelectedStopId(null);
    }
  };

  const handleSelectStop = (id: number) => {
    setSelectedStopId(id);
    // Scroll to the activity card
    const element = document.getElementById(`activity-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="space-y-4">
      {/* Unified Header */}
      <ItineraryHeader
        location={location}
        view={view}
        onViewChange={setView}
        mode={mode}
        onModeChange={setMode}
        showMap={showMap}
        onToggleMap={() => setShowMap(!showMap)}
      />

      {/* Day Selector */}
      <div className="flex items-center justify-between rounded-xl border border-border bg-card p-3">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={goToPreviousDay}
          disabled={selectedDay === 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-3">
          {/* Day Pills */}
          <div className="hidden sm:flex items-center gap-1">
            {days.map((day) => (
              <button
                key={day.day}
                type="button"
                onClick={() => {
                  setSelectedDay(day.day);
                  setSelectedStopId(null);
                }}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-all",
                  selectedDay === day.day
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                {day.day}
              </button>
            ))}
          </div>

          {/* Current Day Info */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left sm:border-l sm:border-border sm:pl-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary sm:hidden" />
              <span className="text-sm font-medium text-foreground">
                Day {selectedDay} of {totalDays}
              </span>
              <Badge variant="secondary" className="text-xs">
                {currentDayInfo.date}
              </Badge>
            </div>
            <span className="text-xs text-muted-foreground mt-0.5">
              {currentDayInfo.label}
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={goToNextDay}
          disabled={selectedDay === totalDays}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {mode === "active" ? (
        <ActiveItinerary
          activities={activeDayActivities}
          tripName={`${location} - Day ${selectedDay}: ${currentDayInfo.label}`}
          onActivitiesChange={(updated) => {
            // Convert back to original Activity format and update
            const converted = updated.map((a) => ({
              ...a,
              day: selectedDay,
              source: "manual",
              authenticity: 0.8,
            }));
            const otherDays = currentActivities.filter((a) => a.day !== selectedDay);
            setCurrentActivities([...otherDays, ...converted]);
          }}
        />
      ) : (
        <div
          className={cn(
            "grid gap-6 transition-all duration-300",
            showMap ? "lg:grid-cols-2" : "lg:grid-cols-1 max-w-4xl"
          )}
        >
          {/* Activities List/Timeline */}
          <div className={cn("order-2 lg:order-1", showMap && "lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto lg:pr-2")}>
            {view === "timeline" ? (
              <ItineraryTimeline
                activities={dayActivities}
                selectedId={selectedStopId}
                onSelectActivity={setSelectedStopId}
              />
            ) : (
              <ItineraryList
                activities={dayActivities}
                selectedId={selectedStopId}
                onSelectActivity={setSelectedStopId}
              />
            )}
          </div>

          {/* Route Map */}
          {showMap && (
            <div className="order-1 lg:order-2 lg:sticky lg:top-4 lg:h-[calc(100vh-200px)]">
              <ItineraryRouteMap
                stops={routeStops}
                selectedStopId={selectedStopId}
                onSelectStop={handleSelectStop}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
