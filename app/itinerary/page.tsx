import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { ItineraryContent } from "@/components/itinerary/itinerary-content";

export default function ItineraryPage() {
  return (
    <AppShell>
      <Suspense fallback={<div className="text-muted-foreground">Loading...</div>}>
        <ItineraryContent />
      </Suspense>
    </AppShell>
  );
}
