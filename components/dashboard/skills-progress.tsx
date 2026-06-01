"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

interface Skill {
  id: string
  name: string
  level: number
  maxLevel: number
  category: string
  hoursLogged: number
}

interface SkillsProgressProps {
  skills: Skill[]
}

export function SkillsProgress({ skills }: SkillsProgressProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Skills Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {skills.map((skill) => {
          const progress = (skill.level / skill.maxLevel) * 100
          return (
            <div key={skill.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{skill.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {skill.category}
                  </Badge>
                </div>
                <span className="text-sm text-muted-foreground">
                  Lvl {skill.level}/{skill.maxLevel}
                </span>
              </div>
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-muted-foreground">{skill.hoursLogged} hours logged</p>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
