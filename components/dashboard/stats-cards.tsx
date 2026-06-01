"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Target, Flame, TrendingUp, Award } from "lucide-react"

interface StatsCardsProps {
  goalsCompleted: number
  currentStreak: number
  skillsLearning: number
  totalPoints: number
}

export function StatsCards({ goalsCompleted, currentStreak, skillsLearning, totalPoints }: StatsCardsProps) {
  const stats = [
    {
      label: "Goals Completed",
      value: goalsCompleted,
      change: "+3 this week",
      icon: Target,
      iconBg: "bg-chart-1/20",
      iconColor: "text-chart-1",
    },
    {
      label: "Current Streak",
      value: `${currentStreak} days`,
      change: "Personal best!",
      icon: Flame,
      iconBg: "bg-chart-4/20",
      iconColor: "text-chart-4",
    },
    {
      label: "Skills Learning",
      value: skillsLearning,
      change: "+2 new skills",
      icon: TrendingUp,
      iconBg: "bg-chart-2/20",
      iconColor: "text-chart-2",
    },
    {
      label: "Total Points",
      value: totalPoints.toLocaleString(),
      change: "+450 this week",
      icon: Award,
      iconBg: "bg-chart-3/20",
      iconColor: "text-chart-3",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                <p className="text-xs text-primary mt-1">{stat.change}</p>
              </div>
              <div className={`p-2.5 rounded-lg ${stat.iconBg}`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
