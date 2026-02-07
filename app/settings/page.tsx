import { AppShell } from "@/components/app-shell";
import { SettingsContent } from "@/components/settings/settings-content";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <SettingsContent />
      </div>
    </AppShell>
  );
}
