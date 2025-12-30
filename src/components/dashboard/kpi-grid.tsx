import { MessageSquareReply, Phone, BookCheck, Sparkles, Timer } from 'lucide-react';
import { dummyData } from '@/lib/dummy-data';
import { KpiCard } from './kpi-card';

const tooltips = {
  inbound_replied: "Total inbound messages/calls we responded to.",
  calls_replied: "Number of phone calls that received AI/human reply.",
  appts_msg_booked: "Appointments created through social/website messages.",
  appts_call_booked: "Appointments created through phone interactions.",
  hot_leads_24h: "Leads matching high-intent filters.",
  avg_response_time_s: "Time (seconds) from inbound to first reply.",
};

export function KpiGrid() {
  const stats = dummyData.stats;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <KpiCard
        title="Inbound Replied"
        value={stats.inbound_replied}
        icon={<MessageSquareReply className="h-6 w-6" />}
        tooltipText={tooltips.inbound_replied}
      />
      <KpiCard
        title="Calls Replied"
        value={stats.calls_replied}
        icon={<Phone className="h-6 w-6" />}
        tooltipText={tooltips.calls_replied}
      />
      <KpiCard
        title="Appts Booked (Msg)"
        value={stats.appts_msg_booked}
        icon={<BookCheck className="h-6 w-6" />}
        tooltipText={tooltips.appts_msg_booked}
      />
      <KpiCard
        title="Appts Booked (Calls)"
        value={stats.appts_call_booked}
        icon={<BookCheck className="h-6 w-6" />}
        tooltipText={tooltips.appts_call_booked}
      />
      <KpiCard
        title="Hot Leads (24h)"
        value={stats.hot_leads_24h}
        icon={<Sparkles className="h-6 w-6" />}
        tooltipText={tooltips.hot_leads_24h}
      />
      <KpiCard
        title="Avg Response Time"
        value={stats.avg_response_time_s}
        unit="s"
        icon={<Timer className="h-6 w-6" />}
        tooltipText={tooltips.avg_response_time_s}
      />
    </div>
  );
}
