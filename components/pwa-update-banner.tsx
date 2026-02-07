"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePWA } from "@/components/pwa-provider";

export function PWAUpdateBanner() {
  const { isUpdateAvailable, updateServiceWorker } = usePWA();

  if (!isUpdateAvailable) return null;

  return (
    <div className="fixed left-4 right-4 top-4 z-50 flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 shadow-lg md:left-auto md:right-4 md:w-80">
      <div>
        <h3 className="font-medium text-foreground">Update Available</h3>
        <p className="text-sm text-muted-foreground">
          A new version is ready.
        </p>
      </div>
      <Button size="sm" onClick={updateServiceWorker} className="shrink-0 gap-2">
        <RefreshCw className="h-4 w-4" />
        Update
      </Button>
    </div>
  );
}
