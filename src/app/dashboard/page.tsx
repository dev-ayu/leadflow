import { KpiGrid } from "@/components/dashboard/kpi-grid";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { ChannelBreakdown } from "@/components/dashboard/channel-breakdown";
import { CampaignComposer } from "@/components/dashboard/campaign-composer";
import { RecentCampaigns } from "@/components/dashboard/recent-campaigns";
import { ChangelogPanel } from "@/components/dashboard/changelog-panel";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in-50">
      <div className="space-y-1">
        <h1 className="text-4xl font-black tracking-tighter font-headline">
          LeadFlow Gravity
        </h1>
        <p className="text-muted-foreground text-lg">
          Never miss a client. Capture. Book. Repeat.
        </p>
      </div>

      <KpiGrid />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <ActivityFeed className="lg:col-span-2" />
        <ChannelBreakdown />
      </div>
      
      <div className="space-y-8">
        <CampaignComposer />
        <RecentCampaigns />
      </div>

      <ChangelogPanel />
    </div>
  );
}
