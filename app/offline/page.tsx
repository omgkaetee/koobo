'use client';

import { WifiOff, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">
      <div className="mb-6 rounded-full bg-muted p-6">
        <WifiOff className="h-12 w-12 text-muted-foreground" />
      </div>
      <h1 className="mb-2 text-2xl font-semibold text-foreground">
        You're offline
      </h1>
      <p className="mb-8 max-w-sm text-muted-foreground">
        It looks like you've lost your internet connection. Some features may be
        unavailable until you're back online.
      </p>
      <Button
        onClick={() => window.location.reload()}
        className="gap-2"
      >
        <RefreshCw className="h-4 w-4" />
        Try Again
      </Button>
      <p className="mt-8 text-sm text-muted-foreground">
        Your saved spots and recent itineraries are still available offline.
      </p>
    </div>
  );
}
