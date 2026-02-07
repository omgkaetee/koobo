import { AppShell } from "@/components/app-shell";
import { PlanWizard } from "@/components/plan/plan-wizard";

export default function PlanPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl py-8">
        <PlanWizard />
      </div>
    </AppShell>
  );
}
