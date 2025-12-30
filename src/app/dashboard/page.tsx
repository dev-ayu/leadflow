import { KpiGrid } from "@/components/dashboard/kpi-grid";
import { ChannelBreakdown } from "@/components/dashboard/channel-breakdown";
import { DateRangePicker } from "@/components/dashboard/date-range-picker";
import { RecentCampaigns } from "@/components/dashboard/recent-campaigns";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in-50">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tighter font-headline">
            LeadFlow Gravity
          </h1>
          <p className="text-muted-foreground text-lg">
            Never miss a client. Capture. Book. Repeat.
          </p>
        </div>
        <DateRangePicker />
      </div>

      <KpiGrid />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RecentCampaigns />
        </div>
        <ChannelBreakdown />
      </div>
    </div>
  );
}
