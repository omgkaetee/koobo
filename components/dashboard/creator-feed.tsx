"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Instagram,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// TikTok icon
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

// Mock creator feed data
const creatorPosts = [
  {
    id: "1",
    creator: {
      username: "@foodieexplorer",
      displayName: "Sarah Chen",
      platform: "instagram" as const,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    content: "Just discovered the BEST ramen spot in East Village. Trust me on this one!",
    spot: "Ramen Lab",
    location: "East Village, NYC",
    timeAgo: "2 hours ago",
    isNew: true,
  },
  {
    id: "2",
    creator: {
      username: "@wanderlust.mike",
      displayName: "Mike Thompson",
      platform: "tiktok" as const,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    content: "This rooftop bar has the best sunset views in Brooklyn",
    spot: "Westlight",
    location: "Williamsburg, Brooklyn",
    timeAgo: "5 hours ago",
    isNew: true,
  },
  {
    id: "3",
    creator: {
      username: "@localvibes.nyc",
      displayName: "NYC Local Vibes",
      platform: "instagram" as const,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    content: "Hidden speakeasy alert! Look for the phone booth...",
    spot: "Please Don't Tell",
    location: "East Village, NYC",
    timeAgo: "1 day ago",
    isNew: false,
  },
];

export function CreatorFeed() {
  const newPostsCount = creatorPosts.filter((p) => p.isNew).length;

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            Creator Feed
            {newPostsCount > 0 && (
              <Badge variant="secondary" className="text-xs bg-primary/20 text-primary">
                {newPostsCount} new
              </Badge>
            )}
          </CardTitle>
          <Link href="/creators">
            <Button variant="ghost" size="sm" className="text-xs gap-1">
              View all
              <ChevronRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {creatorPosts.map((post) => (
            <div
              key={post.id}
              className={cn(
                "p-3 rounded-lg transition-colors",
                post.isNew ? "bg-primary/5 border border-primary/20" : "bg-secondary/30"
              )}
            >
              {/* Creator info */}
              <div className="flex items-center gap-2 mb-2">
                <div className="relative">
                  <Image
                    src={post.creator.avatar || "/placeholder.svg"}
                    alt={post.creator.displayName}
                    width={32}
                    height={32}
                    className="rounded-full bg-secondary"
                  />
                  <div
                    className={cn(
                      "absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full",
                      post.creator.platform === "instagram"
                        ? "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
                        : "bg-black"
                    )}
                  >
                    {post.creator.platform === "instagram" ? (
                      <Instagram className="h-2.5 w-2.5 text-white" />
                    ) : (
                      <TikTokIcon className="h-2.5 w-2.5 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {post.creator.displayName}
                  </p>
                  <p className="text-xs text-muted-foreground">{post.creator.username}</p>
                </div>
                <span className="text-xs text-muted-foreground">{post.timeAgo}</span>
              </div>

              {/* Content */}
              <p className="text-sm text-foreground mb-2">{post.content}</p>

              {/* Spot recommendation */}
              <div className="flex items-center justify-between p-2 rounded bg-secondary/50">
                <div>
                  <p className="text-sm font-medium text-foreground">{post.spot}</p>
                  <p className="text-xs text-muted-foreground">{post.location}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {creatorPosts.length === 0 && (
          <div className="text-center py-8">
            <Sparkles className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No new posts from creators</p>
            <Link href="/creators">
              <Button variant="link" size="sm" className="mt-1">
                Follow more creators
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
