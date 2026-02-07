"use client";

import { useState } from "react";
import { X, Download, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePWA } from "@/components/pwa-provider";

export function PWAInstallBanner() {
  const { isInstallable, promptInstall } = usePWA();
  const [isDismissed, setIsDismissed] = useState(false);

  if (!isInstallable || isDismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card p-4 shadow-lg md:bottom-4 md:left-4 md:right-auto md:w-80 md:rounded-xl md:border">
      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <Smartphone className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-foreground">Install Koobo</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Add to your home screen for quick access and offline use.
          </p>
          <Button
            size="sm"
            onClick={promptInstall}
            className="mt-3 gap-2"
          >
            <Download className="h-4 w-4" />
            Install App
          </Button>
        </div>
      </div>
    </div>
  );
}
