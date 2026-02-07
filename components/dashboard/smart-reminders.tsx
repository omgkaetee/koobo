"use client";

import Link from "next/link";
import {
  Bell,
  Calendar,
  Clock,
  AlertCircle,
  ChevronRight,
  MapPin,
  Bookmark,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Reminder = {
  id: string;
  type: "reservation" | "incomplete" | "saved" | "expiring";
  title: string;
  description: string;
  time?: string;
  action: {
    label: string;
    href: string;
  };
  urgent?: boolean;
};

// Mock reminders data
const initialReminders: Reminder[] = [
  {
    id: "1",
    type: "reservation",
    title: "Sleep No More",
    description: "Reservation tomorrow at 7:00 PM",
    time: "Jan 28",
    action: { label: "View details", href: "/itinerary" },
    urgent: true,
  },
  {
    id: "2",
    type: "incomplete",
    title: "Tokyo Trip",
    description: "3 days planned, 2 more to go",
    action: { label: "Continue planning", href: "/history" },
  },
  {
    id: "3",
    type: "saved",
    title: "5 saved spots near you",
    description: "You haven't visited these Brooklyn spots yet",
    action: { label: "View spots", href: "/saved" },
  },
];

const typeIcons = {
  reservation: Calendar,
  incomplete: Clock,
  saved: Bookmark,
  expiring: AlertCircle,
};

const typeColors = {
  reservation: "text-primary bg-primary/10",
  incomplete: "text-amber-400 bg-amber-400/10",
  saved: "text-blue-400 bg-blue-400/10",
  expiring: "text-red-400 bg-red-400/10",
};

export function SmartReminders() {
  const [reminders, setReminders] = useState(initialReminders);

  const dismissReminder = (id: string) => {
    setReminders(reminders.filter((r) => r.id !== id));
  };

  if (reminders.length === 0) {
    return null;
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            Reminders
            {reminders.some((r) => r.urgent) && (
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            )}
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs"
            onClick={() => setReminders([])}
          >
            Clear all
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {reminders.map((reminder) => {
            const Icon = typeIcons[reminder.type];
            const colorClass = typeColors[reminder.type];

            return (
              <div
                key={reminder.id}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg transition-colors group",
                  reminder.urgent
                    ? "bg-primary/5 border border-primary/20"
                    : "bg-secondary/30 hover:bg-secondary/50"
                )}
              >
                <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", colorClass)}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-medium text-foreground">
                      {reminder.title}
                    </h4>
                    {reminder.urgent && (
                      <Badge variant="secondary" className="text-[10px] h-4 bg-primary/20 text-primary">
                        Urgent
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {reminder.description}
                  </p>
                  {reminder.time && (
                    <p className="text-xs text-primary mt-1">{reminder.time}</p>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <Link href={reminder.action.href}>
                    <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                      {reminder.action.label}
                      <ChevronRight className="h-3 w-3" />
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => dismissReminder(reminder.id)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
