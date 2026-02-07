import { AppShell } from "@/components/app-shell";
import { SavedSpots } from "@/components/saved/saved-spots";

export default function SavedPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl">
        <SavedSpots />
      </div>
    </AppShell>
  );
}
