"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Instagram, Plus, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { OnboardingData } from "../onboarding-wizard";

// TikTok icon
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

type Props = {
  data: OnboardingData;
  onUpdate: (updates: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
};

// Suggested creators
const suggestedCreators = [
  {
    platform: "instagram" as const,
    username: "@foodieexplorer",
    displayName: "Sarah Chen",
    followers: "245K",
  },
  {
    platform: "tiktok" as const,
    username: "@wanderlust.mike",
    displayName: "Mike Thompson",
    followers: "1.2M",
  },
  {
    platform: "instagram" as const,
    username: "@localvibes.nyc",
    displayName: "NYC Local Vibes",
    followers: "89K",
  },
  {
    platform: "tiktok" as const,
    username: "@hiddenspots",
    displayName: "Hidden Spots",
    followers: "567K",
  },
];

export function StepCreators({ data, onUpdate, onNext, onBack }: Props) {
  const [platform, setPlatform] = useState<"instagram" | "tiktok">("instagram");
  const [username, setUsername] = useState("");

  const addCreator = () => {
    if (!username.trim()) return;
    const formattedUsername = username.startsWith("@") ? username : `@${username}`;
    const newCreator = { platform, username: formattedUsername };
    
    // Check if already added
    const exists = data.creators.some(
      (c) => c.username.toLowerCase() === formattedUsername.toLowerCase()
    );
    if (!exists) {
      onUpdate({ creators: [...data.creators, newCreator] });
    }
    setUsername("");
  };

  const addSuggested = (creator: typeof suggestedCreators[0]) => {
    const exists = data.creators.some(
      (c) => c.username.toLowerCase() === creator.username.toLowerCase()
    );
    if (!exists) {
      onUpdate({
        creators: [
          ...data.creators,
          { platform: creator.platform, username: creator.username },
        ],
      });
    }
  };

  const removeCreator = (username: string) => {
    onUpdate({
      creators: data.creators.filter((c) => c.username !== username),
    });
  };

  const isCreatorAdded = (username: string) => {
    return data.creators.some(
      (c) => c.username.toLowerCase() === username.toLowerCase()
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Follow your favorite creators
        </h2>
        <p className="text-muted-foreground mt-1">
          Get recommendations from travel influencers you trust
        </p>
      </div>

      {/* Add creator form */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlatform("instagram")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all",
              platform === "instagram"
                ? "border-primary bg-primary/10"
                : "border-border bg-card hover:border-primary/50"
            )}
          >
            <Instagram className="h-4 w-4" />
            <span className="text-sm">Instagram</span>
          </button>
          <button
            type="button"
            onClick={() => setPlatform("tiktok")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all",
              platform === "tiktok"
                ? "border-primary bg-primary/10"
                : "border-border bg-card hover:border-primary/50"
            )}
          >
            <TikTokIcon className="h-4 w-4" />
            <span className="text-sm">TikTok</span>
          </button>
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="@username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCreator();
              }
            }}
            className="flex-1"
          />
          <Button onClick={addCreator} disabled={!username.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Added creators */}
      {data.creators.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-foreground">
            Following ({data.creators.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.creators.map((creator) => (
              <div
                key={creator.username}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm"
              >
                {creator.platform === "instagram" ? (
                  <Instagram className="h-3 w-3" />
                ) : (
                  <TikTokIcon className="h-3 w-3" />
                )}
                {creator.username}
                <button
                  type="button"
                  onClick={() => removeCreator(creator.username)}
                  className="hover:bg-primary-foreground/20 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Suggested creators */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-foreground">
          Popular travel creators
        </h3>
        <div className="space-y-2">
          {suggestedCreators.map((creator) => {
            const added = isCreatorAdded(creator.username);
            return (
              <button
                key={creator.username}
                type="button"
                onClick={() => !added && addSuggested(creator)}
                disabled={added}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left",
                  added
                    ? "border-primary/30 bg-primary/5 opacity-60"
                    : "border-border bg-card hover:border-primary/50"
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full",
                    creator.platform === "instagram"
                      ? "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
                      : "bg-black"
                  )}
                >
                  {creator.platform === "instagram" ? (
                    <Instagram className="h-5 w-5 text-white" />
                  ) : (
                    <TikTokIcon className="h-5 w-5 text-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm">
                    {creator.displayName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {creator.username} · {creator.followers} followers
                  </p>
                </div>
                {added ? (
                  <div className="flex items-center gap-1 text-xs text-primary">
                    <Check className="h-4 w-4" />
                    Added
                  </div>
                ) : (
                  <div className="text-xs text-muted-foreground">
                    + Add
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Button
          variant="outline"
          size="lg"
          onClick={onBack}
          className="gap-2 bg-transparent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button size="lg" className="flex-1 gap-2" onClick={onNext}>
          {data.creators.length === 0 ? "Skip for now" : "Continue"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
