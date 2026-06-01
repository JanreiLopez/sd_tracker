"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Star, Trophy, Zap } from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: "award" | "star" | "trophy" | "zap"
  earnedAt: string
  rarity: "common" | "rare" | "epic" | "legendary"
}

interface RecentAchievementsProps {
  achievements: Achievement[]
}

const iconMap = {
  award: Award,
  star: Star,
  trophy: Trophy,
  zap: Zap,
}

const rarityConfig = {
  common: "bg-muted text-muted-foreground",
  rare: "bg-chart-5/20 text-chart-5",
  epic: "bg-chart-2/20 text-chart-2",
  legendary: "bg-chart-3/20 text-chart-3",
}

export function RecentAchievements({ achievements }: RecentAchievementsProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Recent Achievements</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {achievements.map((achievement) => {
          const Icon = iconMap[achievement.icon]
          return (
            <div
              key={achievement.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
            >
              <div className={`p-2 rounded-lg ${rarityConfig[achievement.rarity]}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground truncate">{achievement.title}</p>
                  <Badge variant="outline" className="text-xs capitalize">
                    {achievement.rarity}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground truncate">{achievement.description}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {achievement.earnedAt}
              </span>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
