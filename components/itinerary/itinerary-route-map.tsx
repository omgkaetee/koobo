"use client";

import { useState, useEffect } from "react";
import {
  Navigation,
  Clock,
  Footprints,
  Train,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  X,
  Utensils,
  Camera,
  Wine,
  Calendar,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface RouteStop {
  id: number;
  title: string;
  category: "food" | "sightseeing" | "drinks" | "event" | "shopping";
  lat: number;
  lng: number;
  time: string;
}

interface ItineraryRouteMapProps {
  stops: RouteStop[];
  selectedStopId?: number | null;
  onSelectStop?: (id: number) => void;
}

const categoryIcons = {
  food: Utensils,
  sightseeing: Camera,
  drinks: Wine,
  event: Calendar,
  shopping: ShoppingBag,
};

const categoryColors = {
  food: "bg-orange-500",
  sightseeing: "bg-blue-500",
  drinks: "bg-purple-500",
  event: "bg-pink-500",
  shopping: "bg-green-500",
};

// Sample coordinates for NYC locations
const defaultStops: RouteStop[] = [
  { id: 1, title: "Russ & Daughters Cafe", category: "food", lat: 40.7223, lng: -73.9878, time: "9:00 AM" },
  { id: 2, title: "The Tenement Museum", category: "sightseeing", lat: 40.7188, lng: -73.9901, time: "10:30 AM" },
  { id: 3, title: "Xi'an Famous Foods", category: "food", lat: 40.7157, lng: -73.9974, time: "12:30 PM" },
  { id: 4, title: "The High Line", category: "sightseeing", lat: 40.7480, lng: -74.0048, time: "2:00 PM" },
  { id: 5, title: "Please Don't Tell", category: "drinks", lat: 40.7264, lng: -73.9844, time: "4:00 PM" },
  { id: 6, title: "Sleep No More", category: "event", lat: 40.7425, lng: -74.0060, time: "6:30 PM" },
];

export function ItineraryRouteMap({
  stops = defaultStops,
  selectedStopId,
  onSelectStop,
}: ItineraryRouteMapProps) {
  const [zoom, setZoom] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const totalTime = "45 min"; // Declare totalTime variable

  // Lock body scroll when expanded
  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isExpanded]);

  // Calculate bounds for the map
  const minLat = Math.min(...stops.map((s) => s.lat));
  const maxLat = Math.max(...stops.map((s) => s.lat));
  const minLng = Math.min(...stops.map((s) => s.lng));
  const maxLng = Math.max(...stops.map((s) => s.lng));

  const centerLat = (minLat + maxLat) / 2;
  const centerLng = (minLng + maxLng) / 2;

  // Convert lat/lng to map coordinates (0-100%)
  const latRange = maxLat - minLat || 0.01;
  const lngRange = maxLng - minLng || 0.01;

  const getPosition = (lat: number, lng: number) => {
    const x = ((lng - minLng) / lngRange) * 70 + 15;
    const y = ((maxLat - lat) / latRange) * 70 + 15;
    return { x, y };
  };

  // Calculate total route stats
  const totalDistance = "3.2 mi";
  const transitTime = "45 min";
  const walkingTime = "25 min";

  return (
    <>
      {/* Expanded overlay - click to close */}
      {isExpanded && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm cursor-pointer"
          onClick={() => setIsExpanded(false)}
          onKeyDown={(e) => e.key === "Escape" && setIsExpanded(false)}
          aria-label="Close expanded map"
        />
      )}
      <div
        className={cn(
          "relative rounded-xl border border-border bg-card overflow-hidden transition-all duration-300",
          isExpanded ? "fixed left-[calc(16rem+1rem)] right-4 top-20 bottom-4 z-50" : "h-full min-h-[400px]"
        )}
      >
        {/* Map Header */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between gap-2 p-3 bg-gradient-to-b from-card via-card/90 to-transparent">
          {/* Left: stops count + travel stats */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium">
              <Navigation className="h-3.5 w-3.5 text-primary" />
              <span>{stops.length} stops</span>
            </div>
            <TooltipProvider delayDuration={300}>
              <div className="hidden sm:flex items-center gap-2 rounded-full bg-secondary/80 px-3 py-1.5 text-xs">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex items-center gap-1 cursor-help">
                      <Footprints className="h-3 w-3 text-muted-foreground" />
                      <span className="text-foreground">Walk {walkingTime}</span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Total walking time between all stops</p>
                  </TooltipContent>
                </Tooltip>
                <div className="h-3 w-px bg-border" />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex items-center gap-1 cursor-help">
                      <Train className="h-3 w-3 text-muted-foreground" />
                      <span className="text-foreground">Transit {transitTime}</span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Total time on public transit (subway, bus)</p>
                  </TooltipContent>
                </Tooltip>
                <div className="h-3 w-px bg-border" />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="text-foreground cursor-help">{totalDistance}</span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Total route distance</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>
          </div>
          {/* Right: zoom controls + expand/collapse */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setZoom((z) => Math.min(z + 0.25, 2))}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setZoom((z) => Math.max(z - 0.25, 0.5))}
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            {isExpanded ? (
              <Button
                variant="secondary"
                size="sm"
                className="h-8 gap-1.5 ml-1 border border-border"
                onClick={() => setIsExpanded(false)}
              >
                <Minimize2 className="h-4 w-4" />
                Collapse
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setIsExpanded(true)}
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Map Container */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            background: `
              radial-gradient(circle at 30% 40%, hsl(var(--secondary)) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, hsl(var(--muted)) 0%, transparent 50%),
              hsl(var(--card))
            `,
          }}
        >
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Route lines */}
          <svg
            className="absolute inset-0 w-full h-full"
            style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
          >
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Animated route path */}
            {stops.slice(0, -1).map((stop, index) => {
              const nextStop = stops[index + 1];
              const pos1 = getPosition(stop.lat, stop.lng);
              const pos2 = getPosition(nextStop.lat, nextStop.lng);
              
              // Calculate control point for curved line
              const midX = (pos1.x + pos2.x) / 2;
              const midY = (pos1.y + pos2.y) / 2;
              const dx = pos2.x - pos1.x;
              const dy = pos2.y - pos1.y;
              const controlX = midX - dy * 0.2;
              const controlY = midY + dx * 0.2;

              return (
                <g key={`route-${stop.id}`}>
                  {/* Route line shadow */}
                  <path
                    d={`M ${pos1.x}% ${pos1.y}% Q ${controlX}% ${controlY}% ${pos2.x}% ${pos2.y}%`}
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="4"
                    strokeOpacity="0.2"
                    strokeLinecap="round"
                  />
                  {/* Route line */}
                  <path
                    d={`M ${pos1.x}% ${pos1.y}% Q ${controlX}% ${controlY}% ${pos2.x}% ${pos2.y}%`}
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="8 4"
                    className="animate-dash"
                  />
                  {/* Direction arrow */}
                  <circle
                    cx={`${midX}%`}
                    cy={`${midY}%`}
                    r="3"
                    fill="hsl(var(--primary))"
                    className="animate-pulse"
                  />
                </g>
              );
            })}
          </svg>

          {/* Stop markers */}
          <div
            className="absolute inset-0"
            style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
          >
            {stops.map((stop, index) => {
              const pos = getPosition(stop.lat, stop.lng);
              const Icon = categoryIcons[stop.category];
              const isSelected = selectedStopId === stop.id;

              return (
                <button
                  type="button"
                  key={stop.id}
                  className={cn(
                    "absolute flex flex-col items-center gap-1 transition-all duration-200 hover:scale-110 group",
                    isSelected && "scale-110 z-10"
                  )}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  onClick={() => onSelectStop?.(stop.id)}
                >
                  {/* Marker */}
                  <div
                    className={cn(
                      "relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-background shadow-lg transition-all",
                      categoryColors[stop.category],
                      isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-card"
                    )}
                  >
                    <span className="absolute -top-1 -left-1 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
                      {index + 1}
                    </span>
                    <Icon className="h-4 w-4 text-white" />
                  </div>

                  {/* Label */}
                  <div
                    className={cn(
                      "absolute top-full mt-1 px-2 py-1 rounded-md bg-card/95 backdrop-blur-sm border border-border shadow-md whitespace-nowrap transition-opacity",
                      "opacity-0 group-hover:opacity-100",
                      isSelected && "opacity-100"
                    )}
                  >
                    <p className="text-xs font-medium">{stop.title}</p>
                    <p className="text-[10px] text-muted-foreground">{stop.time}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Route summary footer - stop quick nav */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-card via-card/90 to-transparent">
          <div className="flex items-center justify-center gap-2">
            {stops.map((stop, index) => {
              return (
                <button
                  type="button"
                  key={stop.id}
                  onClick={() => onSelectStop?.(stop.id)}
                  className={cn(
                    "flex items-center justify-center w-7 h-7 rounded-full transition-all",
                    categoryColors[stop.category],
                    selectedStopId === stop.id
                      ? "ring-2 ring-primary scale-110"
                      : "opacity-60 hover:opacity-100"
                  )}
                >
                  <span className="text-[10px] font-bold text-white">{index + 1}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -24;
          }
        }
        .animate-dash {
          animation: dash 1s linear infinite;
        }
      `}</style>
    </>
  );
}
