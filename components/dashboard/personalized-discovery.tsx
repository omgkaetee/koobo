"use client";

import Link from "next/link";
import {
  MapPin,
  Sparkles,
  TrendingUp,
  Sun,
  ChevronRight,
  Heart,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Mock personalized recommendations - compact list for sidebar
const recommendations = [
  {
    id: "1",
    type: "ai",
    title: "Hidden Speakeasy Tour",
    location: "Lower East Side",
    icon: Sparkles,
  },
  {
    id: "2",
    type: "trending",
    title: "Smorgasburg Winter",
    location: "Brooklyn",
    icon: TrendingUp,
  },
  {
    id: "3",
    type: "seasonal",
    title: "Central Park Skating",
    location: "Manhattan",
    icon: Sun,
  },
];

const typeColors = {
  ai: "text-primary",
  trending: "text-amber-400",
  seasonal: "text-blue-400",
  nearby: "text-green-400",
};

const typeBadges = {
  ai: "AI Pick",
  trending: "Trending",
  seasonal: "Seasonal",
  nearby: "Nearby",
};

export function PersonalizedDiscovery() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          For You
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          {recommendations.map((rec) => (
            <button
              key={rec.id}
              type="button"
              className="w-full flex items-center gap-2.5 p-2 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors text-left"
            >
              <div
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary",
                  typeColors[rec.type as keyof typeof typeColors]
                )}
              >
                <rec.icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-medium text-foreground truncate">
                  {rec.title}
                </h4>
                <p className="text-[10px] text-muted-foreground truncate">
                  {rec.location}
                </p>
              </div>
              <ChevronRight className="h-3 w-3 text-muted-foreground shrink-0" />
            </button>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="w-full mt-2 text-xs h-7">
          See more suggestions
        </Button>
      </CardContent>
    </Card>
  );
}
