"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

interface Habit {
  id: string
  name: string
  streak: number
  completedToday: boolean
  frequency: string
}

interface HabitsTrackerProps {
  habits: Habit[]
  onToggleHabit: (id: string) => void
}

export function HabitsTracker({ habits, onToggleHabit }: HabitsTrackerProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Today&apos;s Habits</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className={cn(
              "flex items-center justify-between p-3 rounded-lg transition-colors",
              habit.completedToday
                ? "bg-success/10 border border-success/20"
                : "bg-secondary/50 hover:bg-secondary/80"
            )}
          >
            <div className="flex items-center gap-3">
              <Checkbox
                checked={habit.completedToday}
                onCheckedChange={() => onToggleHabit(habit.id)}
                className="border-muted-foreground data-[state=checked]:bg-success data-[state=checked]:border-success"
              />
              <div>
                <p
                  className={cn(
                    "font-medium",
                    habit.completedToday
                      ? "text-muted-foreground line-through"
                      : "text-foreground"
                  )}
                >
                  {habit.name}
                </p>
                <p className="text-xs text-muted-foreground">{habit.frequency}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-chart-4">{habit.streak} 🔥</p>
              <p className="text-xs text-muted-foreground">streak</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
