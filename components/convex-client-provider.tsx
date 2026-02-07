"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { type ReactNode, useEffect, useState } from "react";

interface ConvexClientProviderProps {
  children: ReactNode;
}

export function ConvexClientProvider({ children }: ConvexClientProviderProps) {
  const [client, setClient] = useState<ConvexReactClient | null>(null);

  useEffect(() => {
    const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
    
    if (!convexUrl) {
      console.error("NEXT_PUBLIC_CONVEX_URL environment variable is not set");
      return;
    }

    const convex = new ConvexReactClient(convexUrl);
    setClient(convex);

    return () => {
      convex.close();
    };
  }, []);

  if (!client) {
    return <div>Loading...</div>;
  }

  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}