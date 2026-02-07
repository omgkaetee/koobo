"use client";

import { useServiceWorker } from "@/hooks/use-service-worker";
import { useInstallPrompt } from "@/hooks/use-install-prompt";
import { createContext, useContext, type ReactNode } from "react";

interface PWAContextType {
  isInstallable: boolean;
  isInstalled: boolean;
  isUpdateAvailable: boolean;
  promptInstall: () => Promise<boolean>;
  updateServiceWorker: () => void;
}

const PWAContext = createContext<PWAContextType | null>(null);

export function usePWA() {
  const context = useContext(PWAContext);
  if (!context) {
    throw new Error("usePWA must be used within a PWAProvider");
  }
  return context;
}

export function PWAProvider({ children }: { children: ReactNode }) {
  const { isUpdateAvailable, updateServiceWorker } = useServiceWorker();
  const { isInstallable, isInstalled, promptInstall } = useInstallPrompt();

  return (
    <PWAContext.Provider
      value={{
        isInstallable,
        isInstalled,
        isUpdateAvailable,
        promptInstall,
        updateServiceWorker,
      }}
    >
      {children}
    </PWAContext.Provider>
  );
}
