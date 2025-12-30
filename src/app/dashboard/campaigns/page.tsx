import { CampaignComposer } from "@/components/dashboard/campaign-composer";

export default function CampaignsPage() {
  return (
    <div className="space-y-8 animate-in fade-in-50">
      <div className="space-y-1">
        <h1 className="text-4xl font-black tracking-tighter font-headline">
          Campaigns
        </h1>
      </div>
      <CampaignComposer />
    </div>
  );
}
