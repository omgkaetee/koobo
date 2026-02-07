"use client";

import { useEffect, useState } from "react";

export function useServiceWorker() {
  const [isInstalled, setIsInstalled] = useState(false);
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [registration, setRegistration] =
    useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    // Check basic support
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    // Skip registration in preview environments (vusercontent.net)
    const isPreviewEnv = window.location.hostname.includes("vusercontent.net");
    if (isPreviewEnv) {
      // Service workers have limited support in preview - silently skip
      return;
    }

    setIsSupported(true);

    const registerSW = async () => {
      try {
        // First, verify the SW script is accessible
        const swResponse = await fetch("/api/sw");
        const contentType = swResponse.headers.get("content-type");
        
        if (!contentType?.includes("javascript")) {
          // SW endpoint not returning JS - skip registration
          return;
        }

        const reg = await navigator.serviceWorker.register("/api/sw", {
          scope: "/",
          type: "classic",
        });
        setRegistration(reg);

        // Check if SW is already installed
        if (reg.active) {
          setIsInstalled(true);
        }

        // Listen for updates
        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              if (
                newWorker.state === "installed" &&
                navigator.serviceWorker.controller
              ) {
                setIsUpdateAvailable(true);
              }
            });
          }
        });
      } catch {
        // Service worker registration failed - app continues without offline support
      }
    };

    registerSW();
  }, []);

  const updateServiceWorker = () => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
      window.location.reload();
    }
  };

  return {
    isInstalled,
    isUpdateAvailable,
    isSupported,
    updateServiceWorker,
  };
}
