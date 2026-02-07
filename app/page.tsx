import { AppShell } from "@/components/app-shell";
import { ActiveTrip } from "@/components/dashboard/active-trip";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { CreatorFeed } from "@/components/dashboard/creator-feed";
import { PersonalizedDiscovery } from "@/components/dashboard/personalized-discovery";
import { TripStats } from "@/components/dashboard/trip-stats";
import { RecentSpots } from "@/components/dashboard/recent-spots";
import { ActivityFeed } from "@/components/dashboard/activity-feed";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Quick Actions - Full Width */}
        <QuickActions />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active/Upcoming Trip - Most actionable */}
            <ActiveTrip />

            {/* Creator Feed - Social content */}
            <CreatorFeed />
          </div>

          {/* Right Column - Secondary Content */}
          <div className="space-y-6">
            {/* Trip Stats */}
            <TripStats />

            {/* Personalized Discovery - AI suggestions (smaller side card) */}
            <PersonalizedDiscovery />

            {/* AI Activity - Background tasks */}
            <ActivityFeed />
          </div>
        </div>

        {/* Recently Viewed - Full width at bottom */}
        <RecentSpots />
      </div>
    </AppShell>
  );
}
