"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { dummyData } from "@/lib/dummy-data";
import { cn } from "@/lib/utils";
import { Instagram, MessageSquare, Phone, Globe, Facebook, Milestone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const channelData = Object.entries(dummyData.channels).map(([key, value]) => ({
    channel: key,
    label: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    inquiries: value.inquiries,
}));

const channelIcons: Record<string, LucideIcon> = {
    instagram: Instagram,
    tiktok: MessageSquare,
    facebook: Facebook,
    google_business_profile: Globe,
    phone_calls: Phone,
    forms: Milestone,
};


export function ChannelBreakdown({ className }: { className?: string }) {
  return (
    <Card className={cn("border bg-card/50 backdrop-blur-lg", className)}>
      <CardHeader>
        <CardTitle>Channel Breakdown</CardTitle>
        <CardDescription>Inquiries by channel for the last 30 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {channelData.map((item) => {
            const Icon = channelIcons[item.channel] || Milestone;
            return (
              <div key={item.channel} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{item.label}</span>
                </div>
                <span className="font-bold text-lg">{item.inquiries.toLocaleString()}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
