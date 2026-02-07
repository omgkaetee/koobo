"use client";

import { Sparkles, Utensils, Music, Camera, Users, MapPin, Bot } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// AI Activity shows background AI actions - finding spots, processing
// creator content, updating recommendations, etc.
const activities = [
  {
    id: 1,
    icon: Utensils,
    message: "Found 12 new food spots matching your preferences",
    details: "Based on your saved restaurants",
    time: "2 min ago",
    color: "text-green-400",
    isNew: true,
  },
  {
    id: 2,
    icon: Users,
    message: "Processed new post from @foodieexplorer",
    details: "Added 2 recommendations to your feed",
    time: "1 hour ago",
    color: "text-pink-400",
    isNew: true,
  },
  {
    id: 3,
    icon: MapPin,
    message: "Updated NYC recommendations",
    details: "15 spots refreshed with latest reviews",
    time: "3 hours ago",
    color: "text-blue-400",
    isNew: false,
  },
  {
    id: 4,
    icon: Sparkles,
    message: "Generated personalized suggestions",
    details: "4 new spots for your Tokyo trip",
    time: "5 hours ago",
    color: "text-primary",
    isNew: false,
  },
];

export function ActivityFeed() {
  const newCount = activities.filter((a) => a.isNew).length;

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Bot className="h-4 w-4 text-primary" />
          AI Activity
          {newCount > 0 && (
            <Badge variant="secondary" className="text-xs bg-primary/20 text-primary">
              {newCount} new
            </Badge>
          )}
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          What the AI is doing in the background for you
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className={`flex items-start gap-3 p-2 rounded-lg ${
                activity.isNew ? "bg-primary/5" : ""
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary">
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{activity.message}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {activity.details}
                </p>
                <p className="text-[10px] text-muted-foreground mt-1">
                  {activity.time}
                </p>
              </div>
              {activity.isNew && (
                <span className="flex h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
