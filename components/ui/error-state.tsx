"use client";

import { AlertCircle, RefreshCw, WifiOff, ServerCrash, Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ErrorType = "generic" | "network" | "server" | "not-found" | "permission";

type Props = {
  type?: ErrorType;
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
  compact?: boolean;
};

const errorConfig: Record<ErrorType, { icon: typeof AlertCircle; title: string; message: string }> = {
  generic: {
    icon: AlertCircle,
    title: "Something went wrong",
    message: "An unexpected error occurred. Please try again.",
  },
  network: {
    icon: WifiOff,
    title: "Connection lost",
    message: "Please check your internet connection and try again.",
  },
  server: {
    icon: ServerCrash,
    title: "Server error",
    message: "Our servers are having trouble. Please try again in a moment.",
  },
  "not-found": {
    icon: AlertCircle,
    title: "Not found",
    message: "The requested content could not be found.",
  },
  permission: {
    icon: Ban,
    title: "Access denied",
    message: "You don't have permission to access this content.",
  },
};

export function ErrorState({
  type = "generic",
  title,
  message,
  onRetry,
  retryLabel = "Try again",
  className,
  compact = false,
}: Props) {
  const config = errorConfig[type];
  const Icon = config.icon;
  const displayTitle = title || config.title;
  const displayMessage = message || config.message;

  if (compact) {
    return (
      <div className={cn("flex items-center gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20", className)}>
        <Icon className="h-5 w-5 text-destructive shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">{displayTitle}</p>
          <p className="text-xs text-muted-foreground truncate">{displayMessage}</p>
        </div>
        {onRetry && (
          <Button variant="ghost" size="sm" onClick={onRetry} className="shrink-0 gap-1.5">
            <RefreshCw className="h-3.5 w-3.5" />
            {retryLabel}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center justify-center text-center p-8", className)}>
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 mb-4">
        <Icon className="h-8 w-8 text-destructive" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">{displayTitle}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">{displayMessage}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" className="gap-2 bg-transparent">
          <RefreshCw className="h-4 w-4" />
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
