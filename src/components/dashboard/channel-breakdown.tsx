"use client"

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { dummyData } from "@/lib/dummy-data";
import {
  ChartContainer,
  ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Pie, PieChart, Cell } from "recharts";
import { cn } from "@/lib/utils";

const chartData = Object.entries(dummyData.channels).map(([key, value]) => ({
    channel: key,
    label: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    inquiries: value.inquiries,
    fill: `var(--color-${key})`
}));

const chartConfig = {
  inquiries: {
    label: "Inquiries",
  },
  instagram: {
    label: "Instagram",
    color: "hsl(var(--chart-1))",
  },
  tiktok: {
    label: "TikTok",
    color: "hsl(var(--chart-2))",
  },
  facebook: {
    label: "Facebook",
    color: "hsl(var(--chart-3))",
  },
  google_business_profile: {
    label: "Google Business",
    color: "hsl(var(--chart-4))",
  },
  phone_calls: {
    label: "Phone Calls",
    color: "hsl(var(--chart-5))",
  },
  forms: {
    label: "Forms",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function ChannelBreakdown({ className }: { className?: string }) {
  const totalInquiries = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.inquiries, 0);
  }, []);
  
  // Prevent server-side rendering of the chart
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return null;
  }

  return (
    <Card className={cn("border bg-card/50 backdrop-blur-lg flex flex-col", className)}>
      <CardHeader>
        <CardTitle>Channel Breakdown</CardTitle>
        <CardDescription>Inquiries by channel for the last 30 days.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center pb-6">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="inquiries"
              nameKey="label"
              innerRadius={60}
              strokeWidth={2}
            >
              {chartData.map((entry) => (
                <Cell key={`cell-${entry.channel}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="label" />}
              className="-mt-4"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
