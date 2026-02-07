"use client";

import { type ReactNode, createContext, useRef, useContext } from "react";
import { useAppStore } from "@/lib/store";

type AppStoreApi = typeof useAppStore;

const StoreContext = createContext<AppStoreApi | undefined>(undefined);

export interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const storeRef = useRef<AppStoreApi | undefined>(undefined);
  if (!storeRef.current) {
    storeRef.current = useAppStore;
  }

  return (
    <StoreContext.Provider value={storeRef.current}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return store();
}
