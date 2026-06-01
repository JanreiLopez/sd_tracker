"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts"
import {
  Heart,
  Briefcase,
  DollarSign,
  BookOpen,
  Users,
  Brain,
  Pencil,
  Check,
  X,
} from "lucide-react"

interface LifeArea {
  id: string
  name: string
  score: number
  icon: React.ElementType
  color: string
}

const defaultAreas: LifeArea[] = [
  { id: "health", name: "Health", score: 75, icon: Heart, color: "text-rose-400" },
  { id: "career", name: "Career", score: 68, icon: Briefcase, color: "text-amber-400" },
  { id: "finance", name: "Finance", score: 55, icon: DollarSign, color: "text-emerald-400" },
  { id: "learning", name: "Learning", score: 82, icon: BookOpen, color: "text-primary" },
  { id: "relationships", name: "Relationships", score: 70, icon: Users, color: "text-pink-400" },
  { id: "mental", name: "Mental Health", score: 65, icon: Brain, color: "text-violet-400" },
]

export function LifeAreas() {
  const [areas, setAreas] = useState<LifeArea[]>(defaultAreas)
  const [isEditing, setIsEditing] = useState(false)
  const [editingAreas, setEditingAreas] = useState<LifeArea[]>(defaultAreas)

  const chartData = areas.map((area) => ({
    subject: area.name,
    value: area.score,
    fullMark: 100,
  }))

  const averageScore = Math.round(
    areas.reduce((sum, area) => sum + area.score, 0) / areas.length
  )

  const handleStartEdit = () => {
    setEditingAreas([...areas])
    setIsEditing(true)
  }

  const handleSave = () => {
    setAreas(editingAreas)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditingAreas([...areas])
    setIsEditing(false)
  }

  const handleSliderChange = (id: string, value: number[]) => {
    setEditingAreas((prev) =>
      prev.map((area) =>
        area.id === id ? { ...area, score: value[0] } : area
      )
    )
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-400"
    if (score >= 60) return "text-amber-400"
    return "text-rose-400"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Thriving"
    if (score >= 60) return "Growing"
    if (score >= 40) return "Needs Work"
    return "Critical"
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-lg font-semibold">Life Balance</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Overall Score:{" "}
            <span className={`font-semibold ${getScoreColor(averageScore)}`}>
              {averageScore}%
            </span>{" "}
            <span className="text-muted-foreground/70">
              ({getScoreLabel(averageScore)})
            </span>
          </p>
        </div>
        {!isEditing ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleStartEdit}
            className="text-muted-foreground hover:text-foreground"
          >
            <Pencil className="h-4 w-4 mr-1" />
            Edit
          </Button>
        ) : (
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancel}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSave}
              className="text-primary hover:text-primary"
            >
              <Check className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Radar Chart */}
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={isEditing ? editingAreas.map(a => ({ subject: a.name, value: a.score, fullMark: 100 })) : chartData}>
                <PolarGrid
                  stroke="hsl(var(--border))"
                  strokeOpacity={0.5}
                />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  tickLine={false}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                  tickCount={5}
                  axisLine={false}
                />
                <Radar
                  name="Life Balance"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Area List */}
          <div className="space-y-3">
            {(isEditing ? editingAreas : areas).map((area) => {
              const Icon = area.icon
              return (
                <div key={area.id} className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-muted/50 ${area.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium truncate">
                        {area.name}
                      </span>
                      <span className={`text-sm font-semibold ${getScoreColor(area.score)}`}>
                        {area.score}%
                      </span>
                    </div>
                    {isEditing ? (
                      <Slider
                        value={[area.score]}
                        onValueChange={(value) => handleSliderChange(area.id, value)}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    ) : (
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${area.score}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
