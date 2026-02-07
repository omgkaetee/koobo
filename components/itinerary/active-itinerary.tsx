"use client";

import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  Clock,
  MapPin,
  ChevronRight,
  CheckCircle2,
  Pencil,
  Navigation,
  X,
  Plus,
  Minus,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type Activity = {
  id: number;
  time: string;
  title: string;
  category: "food" | "drinks" | "sightseeing" | "event" | "shopping";
  description: string;
  duration: string;
  durationMinutes: number;
  distance: string;
  lat: number;
  lng: number;
};

type Props = {
  activities: Activity[];
  tripName: string;
  onActivitiesChange?: (activities: Activity[]) => void;
};

function parseTime(timeStr: string): { hours: number; minutes: number; period: "AM" | "PM" } {
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return { hours: 9, minutes: 0, period: "AM" };
  return {
    hours: parseInt(match[1]),
    minutes: parseInt(match[2]),
    period: match[3].toUpperCase() as "AM" | "PM",
  };
}

function formatTime(hours: number, minutes: number, period: "AM" | "PM"): string {
  return `${hours}:${minutes.toString().padStart(2, "0")} ${period}`;
}

function addMinutesToTime(
  hours: number,
  minutes: number,
  period: "AM" | "PM",
  addMinutes: number
): { hours: number; minutes: number; period: "AM" | "PM" } {
  let totalMinutes = (period === "PM" && hours !== 12 ? hours + 12 : hours) * 60 + minutes + addMinutes;
  if (period === "AM" && hours === 12) totalMinutes = minutes + addMinutes;
  
  totalMinutes = totalMinutes % (24 * 60);
  if (totalMinutes < 0) totalMinutes += 24 * 60;
  
  let newHours = Math.floor(totalMinutes / 60);
  const newMinutes = totalMinutes % 60;
  const newPeriod: "AM" | "PM" = newHours >= 12 ? "PM" : "AM";
  
  if (newHours > 12) newHours -= 12;
  if (newHours === 0) newHours = 12;
  
  return { hours: newHours, minutes: newMinutes, period: newPeriod };
}

export function ActiveItinerary({ activities: initialActivities, tripName, onActivitiesChange }: Props) {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [isStarted, setIsStarted] = useState(true); // Auto-start when entering active mode
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [completedStops, setCompletedStops] = useState<Set<number>>(new Set());
  const [stopStartTimes, setStopStartTimes] = useState<Map<number, Date>>(new Map());
  const [startTime, setStartTime] = useState(() => parseTime(initialActivities[0]?.time || "9:00 AM"));
  const [editingDurationId, setEditingDurationId] = useState<number | null>(null);
  const [isEditingStartTime, setIsEditingStartTime] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [tripStartedAt, setTripStartedAt] = useState<Date | null>(new Date());

  // Real-time clock update
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Track when each stop starts
  useEffect(() => {
    if (isStarted && !stopStartTimes.has(currentStopIndex)) {
      setStopStartTimes((prev) => new Map(prev).set(currentStopIndex, new Date()));
    }
  }, [isStarted, currentStopIndex, stopStartTimes]);

  // Calculate elapsed time at current stop
  const getElapsedAtStop = (index: number): string => {
    const stopStart = stopStartTimes.get(index);
    if (!stopStart) return "0:00";
    const elapsed = Math.floor((currentTime.getTime() - stopStart.getTime()) / 1000);
    const mins = Math.floor(elapsed / 60);
    const secs = elapsed % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Calculate time remaining at current stop
  const getTimeRemaining = (index: number, durationMinutes: number): { text: string; isOvertime: boolean } => {
    const stopStart = stopStartTimes.get(index);
    if (!stopStart) return { text: `${durationMinutes} min left`, isOvertime: false };
    const elapsed = Math.floor((currentTime.getTime() - stopStart.getTime()) / 1000 / 60);
    const remaining = durationMinutes - elapsed;
    if (remaining <= 0) {
      return { text: `${Math.abs(remaining)} min over`, isOvertime: true };
    }
    return { text: `${remaining} min left`, isOvertime: false };
  };

  // Get total trip elapsed time
  const getTripElapsed = (): string => {
    if (!tripStartedAt) return "0:00:00";
    const elapsed = Math.floor((currentTime.getTime() - tripStartedAt.getTime()) / 1000);
    const hours = Math.floor(elapsed / 3600);
    const mins = Math.floor((elapsed % 3600) / 60);
    const secs = elapsed % 60;
    return `${hours}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Format current time
  const formatCurrentTime = (): string => {
    return currentTime.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  // Recalculate all times based on start time and durations
  useEffect(() => {
    let currentTime = { ...startTime };
    const updatedActivities = activities.map((activity, index) => {
      const newTime = formatTime(currentTime.hours, currentTime.minutes, currentTime.period);
      currentTime = addMinutesToTime(
        currentTime.hours,
        currentTime.minutes,
        currentTime.period,
        activity.durationMinutes + 15 // Add 15 min travel buffer
      );
      return { ...activity, time: newTime };
    });
    
    if (JSON.stringify(updatedActivities) !== JSON.stringify(activities)) {
      setActivities(updatedActivities);
      onActivitiesChange?.(updatedActivities);
    }
  }, [startTime]);

  const handleStartRoute = () => {
    setIsStarted(true);
    if (!tripStartedAt) {
      setTripStartedAt(new Date());
    }
    // Record start time for current stop if not already tracked
    if (!stopStartTimes.has(currentStopIndex)) {
      setStopStartTimes((prev) => new Map(prev).set(currentStopIndex, new Date()));
    }
  };

  const handlePauseRoute = () => {
    setIsStarted(false);
  };

  const handleResetTrip = () => {
    setIsStarted(true);
    setCurrentStopIndex(0);
    setCompletedStops(new Set());
    setStopStartTimes(new Map([[0, new Date()]]));
    setTripStartedAt(new Date());
  };

  const handleCompleteStop = (index: number) => {
    setCompletedStops((prev) => new Set([...prev, index]));
    if (index < activities.length - 1) {
      setCurrentStopIndex(index + 1);
    }
  };

  const handleUpdateDuration = (id: number, newDurationMinutes: number) => {
    const minDuration = 15;
    const maxDuration = 480; // 8 hours
    const clampedDuration = Math.max(minDuration, Math.min(maxDuration, newDurationMinutes));
    
    setActivities((prev) => {
      const updated = prev.map((a) =>
        a.id === id
          ? {
              ...a,
              durationMinutes: clampedDuration,
              duration: clampedDuration >= 60 
                ? `${Math.floor(clampedDuration / 60)}${clampedDuration % 60 > 0 ? `.${Math.round((clampedDuration % 60) / 6)}` : ''} hours`
                : `${clampedDuration} min`,
            }
          : a
      );
      
      // Recalculate times
      let currentTime = { ...startTime };
      return updated.map((activity) => {
        const newTime = formatTime(currentTime.hours, currentTime.minutes, currentTime.period);
        currentTime = addMinutesToTime(
          currentTime.hours,
          currentTime.minutes,
          currentTime.period,
          activity.durationMinutes + 15
        );
        return { ...activity, time: newTime };
      });
    });
    
    setEditingDurationId(null);
  };

  const handleStartTimeChange = (hours: number, minutes: number, period: "AM" | "PM") => {
    setStartTime({ hours, minutes, period });
    setIsEditingStartTime(false);
  };

  const openGoogleMapsDirections = () => {
    const waypoints = activities
      .filter((_, i) => i > 0 && i < activities.length - 1)
      .map((a) => `${a.lat},${a.lng}`)
      .join("|");
    
    const origin = `${activities[0].lat},${activities[0].lng}`;
    const destination = `${activities[activities.length - 1].lat},${activities[activities.length - 1].lng}`;
    
    const url = waypoints
      ? `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoints}&travelmode=walking`
      : `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=walking`;
    
    window.open(url, "_blank");
  };

  const categoryColors = {
    food: "bg-green-400/10 text-green-400 border-green-400/30",
    drinks: "bg-amber-400/10 text-amber-400 border-amber-400/30",
    sightseeing: "bg-blue-400/10 text-blue-400 border-blue-400/30",
    event: "bg-pink-400/10 text-pink-400 border-pink-400/30",
    shopping: "bg-purple-400/10 text-purple-400 border-purple-400/30",
  };

  return (
    <div className="space-y-4">
      {/* Header Controls */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-foreground">{tripName}</h2>
              <div className="flex items-center gap-3 mt-1 text-sm">
                <div className="flex items-center gap-1.5 text-primary font-mono font-medium">
                  <Clock className="h-4 w-4" />
                  <span>{formatCurrentTime()}</span>
                </div>
                {tripStartedAt && (
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <span>Trip time:</span>
                    <span className="font-mono">{getTripElapsed()}</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <span>
                  Planned start: {formatTime(startTime.hours, startTime.minutes, startTime.period)}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-5 px-1.5 text-xs"
                  onClick={() => setIsEditingStartTime(true)}
                >
                  <Pencil className="h-3 w-3" />
                </Button>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 bg-transparent"
                onClick={openGoogleMapsDirections}
              >
                <Navigation className="h-4 w-4" />
                Open in Maps
              </Button>
              
              {!isStarted ? (
                <Button size="sm" className="gap-2" onClick={handleStartRoute}>
                  <Play className="h-4 w-4" />
                  Resume
                </Button>
              ) : (
                <Button size="sm" variant="secondary" className="gap-2" onClick={handlePauseRoute}>
                  <Pause className="h-4 w-4" />
                  Pause
                </Button>
              )}
            </div>
          </div>
          
          {isStarted && (
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium text-foreground">
                  {completedStops.size} / {activities.length} stops completed
                </span>
              </div>
              <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(completedStops.size / activities.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Start Time Edit Dialog */}
      <Dialog open={isEditingStartTime} onOpenChange={setIsEditingStartTime}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change Start Time</DialogTitle>
            <DialogDescription>
              Adjust when you want to begin your itinerary. All activity times will be recalculated.
            </DialogDescription>
          </DialogHeader>
          <StartTimeEditor
            initialTime={startTime}
            onSave={handleStartTimeChange}
            onCancel={() => setIsEditingStartTime(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Activity List */}
      <div className="space-y-3">
        {activities.map((activity, index) => {
          const isCompleted = completedStops.has(index);
          const isCurrent = isStarted && currentStopIndex === index && !isCompleted;
          
          return (
            <Card
              key={activity.id}
              className={cn(
                "border-border bg-card transition-all",
                isCurrent && "border-primary ring-1 ring-primary",
                isCompleted && "opacity-60"
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Stop Number */}
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium",
                        isCompleted
                          ? "bg-primary text-primary-foreground"
                          : isCurrent
                          ? "bg-primary text-primary-foreground animate-pulse"
                          : "bg-secondary text-muted-foreground"
                      )}
                    >
                      {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                    {isCurrent && (
                      <span className="text-[10px] font-mono text-primary">
                        {getElapsedAtStop(index)}
                      </span>
                    )}
                  </div>

                  {/* Activity Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-medium text-foreground">{activity.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            variant="outline"
                            className={cn("text-xs capitalize", categoryColors[activity.category])}
                          >
                            {activity.category}
                          </Badge>
                          {isCurrent && (() => {
                            const { text, isOvertime } = getTimeRemaining(index, activity.durationMinutes);
                            return (
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-xs font-mono",
                                  isOvertime
                                    ? "bg-destructive/10 text-destructive border-destructive/30"
                                    : "bg-primary/10 text-primary border-primary/30"
                                )}
                              >
                                {text}
                              </Badge>
                            );
                          })()}
                        </div>
                      </div>
                      
                      {isCurrent && (
                        <Button size="sm" onClick={() => handleCompleteStop(index)}>
                          <CheckCircle2 className="h-4 w-4 mr-1" />
                          Done
                        </Button>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                      {activity.description}
                    </p>

                    {/* Duration Editor */}
                    <div className="mt-3 flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {editingDurationId === activity.id ? (
                          <div className="flex items-center gap-1">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6 bg-transparent"
                              onClick={() => handleUpdateDuration(activity.id, activity.durationMinutes - 15)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-16 text-center text-foreground font-medium">
                              {activity.duration}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6 bg-transparent"
                              onClick={() => handleUpdateDuration(activity.id, activity.durationMinutes + 15)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => setEditingDurationId(null)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => setEditingDurationId(activity.id)}
                          >
                            <span>{activity.duration}</span>
                            <Pencil className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{activity.distance}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connector Line */}
                {index < activities.length - 1 && (
                  <div className="ml-4 mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="h-4 w-px bg-border" />
                    <ChevronRight className="h-3 w-3" />
                    <span>~15 min travel</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// Start Time Editor Component
function StartTimeEditor({
  initialTime,
  onSave,
  onCancel,
}: {
  initialTime: { hours: number; minutes: number; period: "AM" | "PM" };
  onSave: (hours: number, minutes: number, period: "AM" | "PM") => void;
  onCancel: () => void;
}) {
  const [hours, setHours] = useState(initialTime.hours);
  const [minutes, setMinutes] = useState(initialTime.minutes);
  const [period, setPeriod] = useState(initialTime.period);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 justify-center">
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Hour</Label>
          <Input
            type="number"
            min={1}
            max={12}
            value={hours}
            onChange={(e) => setHours(Math.max(1, Math.min(12, parseInt(e.target.value) || 1)))}
            className="w-16 text-center bg-secondary"
          />
        </div>
        <span className="text-2xl font-medium mt-5">:</span>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Min</Label>
          <Input
            type="number"
            min={0}
            max={59}
            value={minutes.toString().padStart(2, "0")}
            onChange={(e) => setMinutes(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
            className="w-16 text-center bg-secondary"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Period</Label>
          <div className="flex rounded-lg overflow-hidden border border-border">
            <button
              type="button"
              className={cn(
                "px-3 py-2 text-sm font-medium transition-colors",
                period === "AM" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
              onClick={() => setPeriod("AM")}
            >
              AM
            </button>
            <button
              type="button"
              className={cn(
                "px-3 py-2 text-sm font-medium transition-colors",
                period === "PM" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
              onClick={() => setPeriod("PM")}
            >
              PM
            </button>
          </div>
        </div>
      </div>
      
      <DialogFooter>
        <Button variant="outline" onClick={onCancel} className="bg-transparent">
          Cancel
        </Button>
        <Button onClick={() => onSave(hours, minutes, period)}>
          Save Time
        </Button>
      </DialogFooter>
    </div>
  );
}
