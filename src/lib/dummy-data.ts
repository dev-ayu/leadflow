import type { DummyData, RecentCampaign, ChangelogEntry } from './types';

export const dummyData: DummyData = {
  stats: {
    inbound_replied: 4821,
    calls_replied: 1786,
    appts_msg_booked: 1253,
    appts_call_booked: 932,
    hot_leads_24h: 38,
    avg_response_time_s: 48,
  },
  channels: {
    instagram: { inquiries: 1250, replied: 1100, booked: 600 },
    tiktok: { inquiries: 950, replied: 800, booked: 350 },
    facebook: { inquiries: 720, replied: 600, booked: 280 },
    google_business_profile: { inquiries: 680, replied: 550, booked: 210 },
    phone_calls: { inquiries: 550, replied: 480, booked: 180 },
    forms: { inquiries: 200, replied: 150, booked: 50 },
  },
  recent_activity: [
    { ts: "2025-12-30T11:02:00Z", channel:"instagram", lead:"Maya R.","action":"msg_received","excerpt":"Do you do lip flip?","lead_id":"ig_9931" },
    { ts: "2025-12-30T10:58:00Z", channel:"phone", lead:"Unknown","action":"missed_call","excerpt":"123-456-7890","lead_id":"call_8852" },
    { ts: "2025-12-30T10:50:00Z", channel:"website_form", lead:"Aman K.","action":"form_submitted","excerpt":"Interested in filler","lead_id":"web_3009" },
    { ts: "2025-12-30T10:45:00Z", channel:"facebook", lead:"Jessica L.","action":"msg_received","excerpt":"Hi, how much for...","lead_id":"fb_1209" }
  ],
  campaign_templates: [
    { id:"T1",name:"Cold-Leads: 30-day Reactivate",subject:"We saved your spot — 30% off for returning clients",body:"Hi {{first_name}}, we noticed you were interested in {{service}}. We're opening a few prime slots this week. Reply or book: {{booking_link}} — limited availability." },
    { id:"T2",name:"No-show Recovery",subject:"We missed you — reschedule with a VIP offer",body:"Hi {{first_name}}, we missed you at your appointment. Reschedule now and get 10% off add-on services: {{booking_link}}" },
    { id:"T3",name:"After-hours booking nudge",subject:"Quick — available appointment tomorrow",body:"Hi {{first_name}}, someone canceled and we have a slot at {{slot_time}}. Book fast: {{booking_link}}." }
  ],
};

export const recentCampaigns: RecentCampaign[] = [
  {
    id: 'CAM-001',
    name: 'Q4 Win-back Promo',
    sent: 1200,
    delivered: 1180,
    bounced: 20,
    openRate: 45.5,
    clickRate: 12.2,
    replyRate: 5.1,
    bookings: 45,
    revenueEst: 9000,
    status: 'Completed',
    createdAt: '2025-12-15T14:30:00Z'
  },
  {
    id: 'CAM-002',
    name: 'Holiday Special',
    sent: 2500,
    delivered: 2450,
    bounced: 50,
    openRate: 60.1,
    clickRate: 25.0,
    replyRate: 10.3,
    bookings: 112,
    revenueEst: 22400,
    status: 'Completed',
    createdAt: '2025-11-20T10:00:00Z'
  },
  {
    id: 'CAM-003',
    name: 'January Reactivation',
    sent: 500,
    delivered: 490,
    bounced: 10,
    openRate: 30.2,
    clickRate: 8.9,
    replyRate: 3.2,
    bookings: 15,
    revenueEst: 3000,
    status: 'Sending',
    createdAt: '2026-01-10T09:00:00Z'
  },
];

export const changelogData: ChangelogEntry[] = [
    {
      timestamp: "2025-12-30T11:05:00Z",
      actor: "admin@leadflow.co",
      action: "Launched campaign 'Q4 Win-back Promo'"
    },
    {
      timestamp: "2025-12-29T18:20:00Z",
      actor: "System",
      action: "Integration 'Instagram' reconnected successfully"
    },
    {
      timestamp: "2025-12-29T09:00:00Z",
      actor: "jane.doe@leadflow.co",
      action: "Edited template 'No-show Recovery'"
    }
];
