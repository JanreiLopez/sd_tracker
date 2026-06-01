"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Clock } from "lucide-react"

interface Goal {
  id: string
  title: string
  category: string
  progress: number
  deadline: string
  status: "in-progress" | "completed" | "pending"
}

interface GoalsListProps {
  goals: Goal[]
  onToggleGoal: (id: string) => void
}

export function GoalsList({ goals, onToggleGoal }: GoalsListProps) {
  const statusConfig = {
    "in-progress": { color: "bg-chart-1/20 text-chart-1", icon: Clock },
    completed: { color: "bg-success/20 text-success", icon: CheckCircle2 },
    pending: { color: "bg-muted text-muted-foreground", icon: Circle },
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center justify-between">
          Active Goals
          <Badge variant="secondary" className="font-normal">
            {goals.filter((g) => g.status !== "completed").length} active
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.map((goal) => {
          const config = statusConfig[goal.status]
          const StatusIcon = config.icon
          return (
            <div
              key={goal.id}
              className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary/80 transition-colors cursor-pointer"
              onClick={() => onToggleGoal(goal.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <StatusIcon className={`w-5 h-5 mt-0.5 ${config.color.split(" ")[1]}`} />
                  <div>
                    <h4 className="font-medium text-foreground">{goal.title}</h4>
                    <p className="text-sm text-muted-foreground">{goal.category}</p>
                  </div>
                </div>
                <Badge className={config.color}>{goal.status.replace("-", " ")}</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-foreground font-medium">{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">Due: {goal.deadline}</p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
