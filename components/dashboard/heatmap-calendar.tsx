"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface HeatmapCalendarProps {
  data?: Record<string, number>
}

function generateMockData(): Record<string, number> {
  const data: Record<string, number> = {}
  const today = new Date()
  
  for (let i = 0; i < 365; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split("T")[0]
    
    // Generate realistic activity patterns
    const dayOfWeek = date.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    const baseChance = isWeekend ? 0.4 : 0.7
    
    if (Math.random() < baseChance) {
      // Weight towards lower values with occasional spikes
      const rand = Math.random()
      if (rand < 0.3) data[dateStr] = 1
      else if (rand < 0.55) data[dateStr] = 2
      else if (rand < 0.75) data[dateStr] = 3
      else if (rand < 0.9) data[dateStr] = 4
      else data[dateStr] = 5
    }
  }
  
  return data
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function getIntensityClass(value: number): string {
  if (value === 0) return "bg-muted/30"
  if (value === 1) return "bg-primary/20"
  if (value === 2) return "bg-primary/40"
  if (value === 3) return "bg-primary/60"
  if (value === 4) return "bg-primary/80"
  return "bg-primary"
}

export function HeatmapCalendar({ data }: HeatmapCalendarProps) {
  const activityData = useMemo(() => data || generateMockData(), [data])
  
  const { weeks, monthLabels } = useMemo(() => {
    const today = new Date()
    const weeks: { date: Date; value: number }[][] = []
    const monthLabels: { month: string; weekIndex: number }[] = []
    
    // Start from 52 weeks ago
    const startDate = new Date(today)
    startDate.setDate(startDate.getDate() - 364)
    
    // Adjust to start on Sunday
    const dayOfWeek = startDate.getDay()
    startDate.setDate(startDate.getDate() - dayOfWeek)
    
    let currentWeek: { date: Date; value: number }[] = []
    let lastMonth = -1
    
    const endDate = new Date(today)
    endDate.setDate(endDate.getDate() + (6 - today.getDay()))
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split("T")[0]
      const value = activityData[dateStr] || 0
      
      currentWeek.push({ date: new Date(d), value })
      
      // Track month changes for labels
      if (d.getMonth() !== lastMonth && d.getDate() <= 7) {
        monthLabels.push({ month: MONTHS[d.getMonth()], weekIndex: weeks.length })
        lastMonth = d.getMonth()
      }
      
      if (currentWeek.length === 7) {
        weeks.push(currentWeek)
        currentWeek = []
      }
    }
    
    if (currentWeek.length > 0) {
      weeks.push(currentWeek)
    }
    
    return { weeks, monthLabels }
  }, [activityData])
  
  const totalActivities = useMemo(() => {
    return Object.values(activityData).reduce((sum, val) => sum + val, 0)
  }, [activityData])
  
  const activeDays = useMemo(() => {
    return Object.values(activityData).filter((val) => val > 0).length
  }, [activityData])

  return (
    <Card className="border-border/50 bg-card/50">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Activity</CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{totalActivities} contributions</span>
            <span>{activeDays} active days</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-1">
          {/* Day labels */}
          <div className="flex flex-col gap-[3px] text-xs text-muted-foreground pr-2 pt-5">
            {DAYS.map((day, i) => (
              <div
                key={day}
                className={cn(
                  "h-[11px] leading-[11px]",
                  i % 2 === 0 ? "opacity-0" : "opacity-100"
                )}
              >
                {day}
              </div>
            ))}
          </div>
          
          {/* Calendar grid */}
          <div className="flex-1 overflow-x-auto">
            {/* Month labels */}
            <div className="flex mb-1 text-xs text-muted-foreground h-4">
              {monthLabels.map(({ month, weekIndex }, i) => (
                <div
                  key={`${month}-${i}`}
                  className="absolute"
                  style={{ marginLeft: `${weekIndex * 14}px` }}
                >
                  {month}
                </div>
              ))}
            </div>
            
            {/* Weeks grid */}
            <div className="flex gap-[3px] relative">
              {/* Month labels positioned above */}
              <div className="absolute -top-4 left-0 right-0 flex text-xs text-muted-foreground">
                {monthLabels.map(({ month, weekIndex }, i) => (
                  <span
                    key={`${month}-${i}`}
                    style={{ 
                      position: "absolute",
                      left: `${weekIndex * 14}px`
                    }}
                  >
                    {month}
                  </span>
                ))}
              </div>
              
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  {week.map((day, dayIndex) => {
                    const isToday = day.date.toDateString() === new Date().toDateString()
                    const isFuture = day.date > new Date()
                    
                    return (
                      <div
                        key={`${weekIndex}-${dayIndex}`}
                        className={cn(
                          "w-[11px] h-[11px] rounded-[2px] transition-colors",
                          isFuture ? "bg-transparent" : getIntensityClass(day.value),
                          isToday && "ring-1 ring-foreground/50"
                        )}
                        title={`${day.date.toLocaleDateString("en-US", { 
                          weekday: "short",
                          month: "short", 
                          day: "numeric",
                          year: "numeric"
                        })}: ${day.value} activities`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="flex items-center justify-end gap-2 mt-4 text-xs text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-[3px]">
            {[0, 1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={cn(
                  "w-[11px] h-[11px] rounded-[2px]",
                  getIntensityClass(level)
                )}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  )
}
