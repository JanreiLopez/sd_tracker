"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface AddItemDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddGoal: (goal: { title: string; category: string; deadline: string }) => void
  onAddHabit: (habit: { name: string; frequency: string }) => void
  onAddSkill: (skill: { name: string; category: string }) => void
}

export function AddItemDialog({
  open,
  onOpenChange,
  onAddGoal,
  onAddHabit,
  onAddSkill,
}: AddItemDialogProps) {
  const [goalTitle, setGoalTitle] = useState("")
  const [goalCategory, setGoalCategory] = useState("")
  const [goalDeadline, setGoalDeadline] = useState("")
  const [habitName, setHabitName] = useState("")
  const [habitFrequency, setHabitFrequency] = useState("")
  const [skillName, setSkillName] = useState("")
  const [skillCategory, setSkillCategory] = useState("")

  const handleAddGoal = () => {
    if (goalTitle && goalCategory && goalDeadline) {
      onAddGoal({ title: goalTitle, category: goalCategory, deadline: goalDeadline })
      setGoalTitle("")
      setGoalCategory("")
      setGoalDeadline("")
      onOpenChange(false)
    }
  }

  const handleAddHabit = () => {
    if (habitName && habitFrequency) {
      onAddHabit({ name: habitName, frequency: habitFrequency })
      setHabitName("")
      setHabitFrequency("")
      onOpenChange(false)
    }
  }

  const handleAddSkill = () => {
    if (skillName && skillCategory) {
      onAddSkill({ name: skillName, category: skillCategory })
      setSkillName("")
      setSkillCategory("")
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-card border-border">
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="goal" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="goal">Goal</TabsTrigger>
            <TabsTrigger value="habit">Habit</TabsTrigger>
            <TabsTrigger value="skill">Skill</TabsTrigger>
          </TabsList>
          <TabsContent value="goal" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="goal-title">Goal Title</Label>
              <Input
                id="goal-title"
                placeholder="e.g., Learn Spanish"
                value={goalTitle}
                onChange={(e) => setGoalTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="goal-category">Category</Label>
              <Select value={goalCategory} onValueChange={setGoalCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Health">Health</SelectItem>
                  <SelectItem value="Career">Career</SelectItem>
                  <SelectItem value="Learning">Learning</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="Personal">Personal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="goal-deadline">Deadline</Label>
              <Input
                id="goal-deadline"
                type="date"
                value={goalDeadline}
                onChange={(e) => setGoalDeadline(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button onClick={handleAddGoal}>Add Goal</Button>
            </DialogFooter>
          </TabsContent>
          <TabsContent value="habit" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="habit-name">Habit Name</Label>
              <Input
                id="habit-name"
                placeholder="e.g., Morning meditation"
                value={habitName}
                onChange={(e) => setHabitName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="habit-frequency">Frequency</Label>
              <Select value={habitFrequency} onValueChange={setHabitFrequency}>
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Weekdays">Weekdays</SelectItem>
                  <SelectItem value="Weekends">Weekends</SelectItem>
                  <SelectItem value="3x per week">3x per week</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button onClick={handleAddHabit}>Add Habit</Button>
            </DialogFooter>
          </TabsContent>
          <TabsContent value="skill" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="skill-name">Skill Name</Label>
              <Input
                id="skill-name"
                placeholder="e.g., Public Speaking"
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="skill-category">Category</Label>
              <Select value={skillCategory} onValueChange={setSkillCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Technical">Technical</SelectItem>
                  <SelectItem value="Creative">Creative</SelectItem>
                  <SelectItem value="Language">Language</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                  <SelectItem value="Physical">Physical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button onClick={handleAddSkill}>Add Skill</Button>
            </DialogFooter>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
