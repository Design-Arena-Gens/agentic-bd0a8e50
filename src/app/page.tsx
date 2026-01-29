import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { LeadGenerationPanel } from "@/components/lead/lead-generation-panel";
import { AnalyticsPanel } from "@/components/dashboard/analytics-panel";
import { LeadTable } from "@/components/lead/lead-table";
import { TeamPerformance } from "@/components/dashboard/team-performance";
import { IntegrationHub } from "@/components/integrations/integration-hub";

export default function Home() {
  return (
    <div className="flex flex-col gap-6 pb-12">
      <DashboardHeader />
      <LeadGenerationPanel />
      <AnalyticsPanel />
      <LeadTable />
      <TeamPerformance />
      <IntegrationHub />
    </div>
  );
}
