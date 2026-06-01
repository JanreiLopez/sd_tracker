"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface ActivityChartProps {
  data: { date: string; activities: number; goals: number }[]
}

export function ActivityChart({ data }: ActivityChartProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Weekly Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorActivities" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.75 0.15 180)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.75 0.15 180)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorGoals" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.7 0.18 280)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.7 0.18 280)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.01 260)" />
              <XAxis
                dataKey="date"
                tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 12 }}
                stroke="oklch(0.28 0.01 260)"
              />
              <YAxis
                tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 12 }}
                stroke="oklch(0.28 0.01 260)"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.16 0.01 260)",
                  border: "1px solid oklch(0.28 0.01 260)",
                  borderRadius: "8px",
                  color: "oklch(0.95 0.01 260)",
                }}
              />
              <Area
                type="monotone"
                dataKey="activities"
                stroke="oklch(0.75 0.15 180)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorActivities)"
              />
              <Area
                type="monotone"
                dataKey="goals"
                stroke="oklch(0.7 0.18 280)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorGoals)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-1" />
            <span className="text-sm text-muted-foreground">Activities</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-2" />
            <span className="text-sm text-muted-foreground">Goals</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
