"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  MapPin,
  Calendar,
  Clock,
  Play,
  ChevronRight,
  Cloud,
  Sun,
  CloudRain,
  Thermometer,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

// Mock data for active/upcoming trip
const activeTrip = {
  id: "1",
  destination: "New York City",
  dates: "Jan 27-30, 2026",
  daysUntil: 0, // 0 means today
  currentDay: 1,
  totalDays: 3,
  completedStops: 2,
  totalStops: 6,
  weather: {
    condition: "sunny",
    temp: 45,
    high: 48,
    low: 38,
  },
  nextStop: {
    name: "Xi'an Famous Foods",
    time: "12:30 PM",
    category: "Food",
  },
  todaySchedule: [
    { time: "9:00 AM", name: "Russ & Daughters", done: true },
    { time: "10:30 AM", name: "Tenement Museum", done: true },
    { time: "12:30 PM", name: "Xi'an Famous Foods", done: false, current: true },
    { time: "2:00 PM", name: "The High Line", done: false },
    { time: "4:00 PM", name: "Please Don't Tell", done: false },
    { time: "6:30 PM", name: "Sleep No More", done: false },
  ],
};

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
};

export function ActiveTrip() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const trip = activeTrip;
  const progress = (trip.completedStops / trip.totalStops) * 100;
  const WeatherIcon = weatherIcons[trip.weather.condition as keyof typeof weatherIcons] || Sun;

  const getCountdownText = () => {
    if (trip.daysUntil === 0) return "Today";
    if (trip.daysUntil === 1) return "Tomorrow";
    return `In ${trip.daysUntil} days`;
  };

  return (
    <Card className="border-border bg-card overflow-hidden">
      <CardContent className="p-0">
        {/* Header with destination and weather */}
        <div className="flex items-center justify-between p-4 pb-3 border-b border-border">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge
                variant="secondary"
                className={cn(
                  "text-xs",
                  trip.daysUntil === 0 && "bg-primary/20 text-primary"
                )}
              >
                {getCountdownText()}
              </Badge>
              <span className="text-xs text-muted-foreground">
                Day {trip.currentDay} of {trip.totalDays}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              {trip.destination}
            </h3>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
              <Calendar className="h-3 w-3" />
              {trip.dates}
            </p>
          </div>

          {/* Weather widget */}
          <div className="flex flex-col items-end text-right">
            <div className="flex items-center gap-2">
              <WeatherIcon className="h-8 w-8 text-primary" />
              <span className="text-2xl font-semibold text-foreground">
                {trip.weather.temp}°F
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Thermometer className="h-3 w-3" />
              H: {trip.weather.high}° L: {trip.weather.low}°
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="px-4 py-3 bg-secondary/30">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>Today's progress</span>
            <span>{trip.completedStops} of {trip.totalStops} stops completed</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Next stop highlight */}
        {trip.nextStop && (
          <div className="px-4 py-3 border-b border-border">
            <p className="text-xs text-muted-foreground mb-1">Up next</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{trip.nextStop.name}</p>
                  <p className="text-sm text-muted-foreground">{trip.nextStop.time}</p>
                </div>
              </div>
              <Badge variant="secondary" className="text-xs">
                {trip.nextStop.category}
              </Badge>
            </div>
          </div>
        )}

        {/* Today's schedule preview */}
        <div className="px-4 py-3">
          <p className="text-xs text-muted-foreground mb-2">Today's schedule</p>
          <div className="space-y-1.5">
            {trip.todaySchedule.slice(0, 4).map((stop, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-center gap-2 text-sm py-1 px-2 rounded",
                  stop.current && "bg-primary/10",
                  stop.done && "opacity-50"
                )}
              >
                <span className={cn(
                  "w-16 text-xs",
                  stop.done ? "text-muted-foreground line-through" : "text-muted-foreground"
                )}>
                  {stop.time}
                </span>
                <span className={cn(
                  "flex-1",
                  stop.done && "line-through text-muted-foreground",
                  stop.current && "text-primary font-medium"
                )}>
                  {stop.name}
                </span>
                {stop.current && (
                  <Badge variant="secondary" className="text-[10px] h-5">
                    Now
                  </Badge>
                )}
              </div>
            ))}
            {trip.todaySchedule.length > 4 && (
              <p className="text-xs text-muted-foreground pl-2">
                +{trip.todaySchedule.length - 4} more stops
              </p>
            )}
          </div>
        </div>

        {/* Action button */}
        <div className="p-4 pt-2">
          <Link href="/itinerary">
            <Button className="w-full gap-2">
              <Play className="h-4 w-4" />
              Continue Trip
              <ChevronRight className="h-4 w-4 ml-auto" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
