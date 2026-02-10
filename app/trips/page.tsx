import { AppShell } from "@/components/app-shell";
import { TripsList } from "@/components/trips/trips-list";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function TripsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Trips</h1>
            <p className="text-muted-foreground mt-1">
              Manage and view all your planned adventures
            </p>
          </div>
          <Link href="/plan">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Trip
            </Button>
          </Link>
        </div>

        {/* Trips List */}
        <TripsList />
      </div>
    </AppShell>
  );
}