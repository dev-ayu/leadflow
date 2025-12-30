export type Stats = {
  inbound_replied: number;
  calls_replied: number;
  appts_msg_booked: number;
  appts_call_booked: number;
  hot_leads_24h: number;
  avg_response_time_s: number;
};

export type ChannelStats = {
  inquiries: number;
  replied: number;
  booked: number;
};

export type Channels = {
  phone: ChannelStats;
  instagram: ChannelStats;
  facebook: ChannelStats;
  google_maps: ChannelStats;
  website_form: ChannelStats;
};

export type Activity = {
  ts: string;
  channel: keyof Channels | string;
  lead: string;
  action: 'msg_received' | 'missed_call' | 'form_submitted';
  excerpt: string;
  lead_id: string;
};

export type CampaignTemplate = {
  id: string;
  name: string;
  subject: string;
  body: string;
};

export type DummyData = {
  stats: Stats;
  channels: Channels;
  recent_activity: Activity[];
  campaign_templates: CampaignTemplate[];
};

export type RecentCampaign = {
  id: string;
  name: string;
  sent: number;
  delivered: number;
  bounced: number;
  openRate: number;
  clickRate: number;
  replyRate: number;
  bookings: number;
  revenueEst: number;
  status: 'Completed' | 'Sending' | 'Draft';
  createdAt: string;
};

export type ChangelogEntry = {
  timestamp: string;
  actor: string;
  action: string;
};
