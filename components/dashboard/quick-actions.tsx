"use client";

import Link from "next/link";
import {
  Sparkles,
  Map,
  Bookmark,
  Users,
  History,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const secondaryActions = [
  {
    href: "/history",
    icon: History,
    label: "Itineraries",
  },
  {
    href: "/creators",
    icon: Users,
    label: "Creators",
  },
  {
    href: "/map",
    icon: Map,
    label: "Map",
  },
  {
    href: "/saved",
    icon: Bookmark,
    label: "Saved",
  },
];

export function QuickActions() {
  return (
    <div className="space-y-4">
      {/* Primary CTA - Plan New Trip */}
      <Link href="/plan" className="block group">
        <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Plan a New Trip</h2>
                <p className="text-sm text-muted-foreground">
                  Let AI craft your perfect authentic experience
                </p>
              </div>
            </div>
            <Link href="/plan">
              <Button size="lg" className="gap-2 group-hover:gap-3 transition-all">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          {/* Decorative elements */}
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-primary/5 blur-xl" />
        </div>
      </Link>

      {/* Secondary Actions */}
      <div className="grid grid-cols-4 gap-2">
        {secondaryActions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="flex flex-col items-center justify-center gap-2 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/60 transition-colors text-center"
          >
            <action.icon className="h-5 w-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
