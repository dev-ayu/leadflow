"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAnimatedCounter } from "@/hooks/use-animated-counter";
import {
  ChartContainer,
  ChartConfig,
} from "@/components/ui/chart";
import { Area, AreaChart } from "recharts";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const chartData = [
  { day: '1', value: Math.floor(Math.random() * 100) + 100 },
  { day: '2', value: Math.floor(Math.random() * 100) + 120 },
  { day: '3', value: Math.floor(Math.random() * 100) + 150 },
  { day: '4', value: Math.floor(Math.random() * 100) + 180 },
  { day: '5', value: Math.floor(Math.random() * 100) + 220 },
  { day: '6', value: Math.floor(Math.random() * 100) + 200 },
  { day: '7', value: Math.floor(Math.random() * 100) + 250 },
]

const chartConfig = {
  value: {
    label: "Value",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

type KpiCardProps = {
  title: string;
  value: number;
  icon: ReactNode;
  unit?: string;
  className?: string;
  tooltipText: string;
};

export function KpiCard({ title, value, icon, unit, className, tooltipText }: KpiCardProps) {
  const { count, ref } = useAnimatedCounter(value, 1500);

  return (
    <Card className={cn("border bg-card/50 backdrop-blur-lg", className)}>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <div className="text-accent">{icon}</div>
              </div>
              <div className="flex items-end gap-4">
                <div ref={ref} className="text-4xl font-bold font-headline">
                  {count.toLocaleString()}
                  {unit && <span className="text-2xl text-muted-foreground ml-1">{unit}</span>}
                </div>
                <div className="h-12 w-24 flex-shrink-0">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <AreaChart
                      accessibilityLayer
                      data={chartData}
                      margin={{ left: 0, right: 0, top: 4, bottom: 4 }}
                    >
                      <defs>
                        <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <Area
                        dataKey="value"
                        type="natural"
                        fill="url(#fillValue)"
                        stroke="var(--color-value)"
                        strokeWidth={2}
                        stackId="a"
                      />
                    </AreaChart>
                  </ChartContainer>
                </div>
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{tooltipText}</p>
            <p className="text-xs text-muted-foreground">7-day trend vs prior week</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </Card>
  );
}
