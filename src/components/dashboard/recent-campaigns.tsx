"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { recentCampaigns } from "@/lib/dummy-data";
import { format } from "date-fns";
import { summarizeCampaign } from "@/ai/flows/smart-campaign-summarizer";
import type { RecentCampaign } from "@/lib/types";
import { useState } from "react";
import { Button } from "../ui/button";
import { BrainCircuit } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Skeleton } from "../ui/skeleton";
import { cn } from "@/lib/utils";

const statusColors: Record<RecentCampaign['status'], string> = {
    Completed: 'bg-green-500/20 text-green-400 border-green-500/30',
    Sending: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Draft: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

function CampaignSummary({ campaign }: { campaign: RecentCampaign }) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerateSummary = async () => {
    setIsOpen(true);
    if (summary) return;

    setIsLoading(true);
    try {
      const result = await summarizeCampaign({
        sent: campaign.sent,
        delivered: campaign.delivered,
        bounced: campaign.bounced,
        openRate: campaign.openRate,
        clickRate: campaign.clickRate,
        replyRate: campaign.replyRate,
        bookings: campaign.bookings,
        revenueEst: campaign.revenueEst,
      });
      setSummary(result.summary);
    } catch (e) {
      console.error(e);
      setSummary("Failed to generate summary.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button variant="ghost" size="sm" onClick={handleGenerateSummary}>
        <BrainCircuit className="h-4 w-4 mr-2" />
        AI Summary
      </Button>
      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>AI Summary for "{campaign.name}"</AlertDialogTitle>
            <AlertDialogDescription>
              {isLoading && <div className="space-y-2 pt-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div> }
              {!isLoading && summary}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export function RecentCampaigns() {
    return (
    <Card className="border bg-card/50 backdrop-blur-lg">
      <CardHeader>
        <CardTitle>Recent Campaigns</CardTitle>
        <CardDescription>Review the performance of your latest campaigns.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Sent</TableHead>
              <TableHead className="text-right">Open Rate</TableHead>
              <TableHead className="text-right">Bookings</TableHead>
              <TableHead className="text-right">Revenue (est.)</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentCampaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell>
                    <div className="font-medium">{campaign.name}</div>
                    <div className="text-xs text-muted-foreground">{format(new Date(campaign.createdAt), "PPP")}</div>
                </TableCell>
                <TableCell><Badge className={cn(statusColors[campaign.status])}>{campaign.status}</Badge></TableCell>
                <TableCell className="text-right">{campaign.sent.toLocaleString()}</TableCell>
                <TableCell className="text-right">{campaign.openRate}%</TableCell>
                <TableCell className="text-right">{campaign.bookings}</TableCell>
                <TableCell className="text-right text-green-400">${campaign.revenueEst.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <CampaignSummary campaign={campaign} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
