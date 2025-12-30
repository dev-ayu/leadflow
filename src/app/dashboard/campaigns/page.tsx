import { CampaignComposer } from "@/components/dashboard/campaign-composer";
import { RecentCampaigns } from "@/components/dashboard/recent-campaigns";

export default function CampaignsPage() {
  return (
    <div className="space-y-8 animate-in fade-in-50">
      <div className="space-y-1">
        <h1 className="text-4xl font-black tracking-tighter font-headline">
          Campaigns
        </h1>
        <p className="text-muted-foreground text-lg">
          Create and manage your campaigns.
        </p>
      </div>
      <CampaignComposer />
      <RecentCampaigns />
    </div>
  );
}
