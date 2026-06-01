"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Plus, Trash2, Flame, Apple, Coffee, UtensilsCrossed } from "lucide-react"

interface FoodEntry {
  id: string
  name: string
  calories: number
  meal: "breakfast" | "lunch" | "dinner" | "snack"
  time: string
}

const mealIcons = {
  breakfast: Coffee,
  lunch: UtensilsCrossed,
  dinner: UtensilsCrossed,
  snack: Apple,
}

const mealColors = {
  breakfast: "text-amber-400",
  lunch: "text-emerald-400",
  dinner: "text-blue-400",
  snack: "text-pink-400",
}

export function CalorieTracker() {
  const [dailyGoal] = useState(2000)
  const [entries, setEntries] = useState<FoodEntry[]>([
    { id: "1", name: "Oatmeal with berries", calories: 350, meal: "breakfast", time: "8:00 AM" },
    { id: "2", name: "Grilled chicken salad", calories: 450, meal: "lunch", time: "12:30 PM" },
    { id: "3", name: "Apple", calories: 95, meal: "snack", time: "3:00 PM" },
    { id: "4", name: "Salmon with vegetables", calories: 520, meal: "dinner", time: "7:00 PM" },
  ])
  
  const [showAddForm, setShowAddForm] = useState(false)
  const [newEntry, setNewEntry] = useState({ name: "", calories: "", meal: "breakfast" as const })

  const totalCalories = entries.reduce((sum, entry) => sum + entry.calories, 0)
  const remaining = dailyGoal - totalCalories
  const progress = Math.min((totalCalories / dailyGoal) * 100, 100)

  const mealTotals = {
    breakfast: entries.filter(e => e.meal === "breakfast").reduce((sum, e) => sum + e.calories, 0),
    lunch: entries.filter(e => e.meal === "lunch").reduce((sum, e) => sum + e.calories, 0),
    dinner: entries.filter(e => e.meal === "dinner").reduce((sum, e) => sum + e.calories, 0),
    snack: entries.filter(e => e.meal === "snack").reduce((sum, e) => sum + e.calories, 0),
  }

  const addEntry = () => {
    if (!newEntry.name || !newEntry.calories) return
    
    const now = new Date()
    const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    
    setEntries([
      ...entries,
      {
        id: Date.now().toString(),
        name: newEntry.name,
        calories: parseInt(newEntry.calories),
        meal: newEntry.meal,
        time,
      },
    ])
    setNewEntry({ name: "", calories: "", meal: "breakfast" })
    setShowAddForm(false)
  }

  const removeEntry = (id: string) => {
    setEntries(entries.filter(e => e.id !== id))
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            Calorie Tracker
          </CardTitle>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowAddForm(!showAddForm)}
            className="h-8"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Food
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Daily Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Daily Progress</span>
            <span className="font-medium">
              {totalCalories.toLocaleString()} / {dailyGoal.toLocaleString()} kcal
            </span>
          </div>
          <Progress value={progress} className="h-3" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span className={remaining >= 0 ? "text-emerald-400" : "text-red-400"}>
              {remaining >= 0 ? `${remaining} kcal remaining` : `${Math.abs(remaining)} kcal over`}
            </span>
            <span>{progress.toFixed(0)}%</span>
          </div>
        </div>

        {/* Meal Summary */}
        <div className="grid grid-cols-4 gap-2">
          {(["breakfast", "lunch", "dinner", "snack"] as const).map((meal) => {
            const Icon = mealIcons[meal]
            return (
              <div
                key={meal}
                className="flex flex-col items-center p-2 rounded-lg bg-muted/30 text-center"
              >
                <Icon className={`h-4 w-4 mb-1 ${mealColors[meal]}`} />
                <span className="text-xs text-muted-foreground capitalize">{meal}</span>
                <span className="text-sm font-medium">{mealTotals[meal]}</span>
              </div>
            )
          })}
        </div>

        {/* Add Form */}
        {showAddForm && (
          <div className="p-3 rounded-lg bg-muted/30 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Food name"
                value={newEntry.name}
                onChange={(e) => setNewEntry({ ...newEntry, name: e.target.value })}
                className="h-9"
              />
              <Input
                type="number"
                placeholder="Calories"
                value={newEntry.calories}
                onChange={(e) => setNewEntry({ ...newEntry, calories: e.target.value })}
                className="h-9"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={newEntry.meal}
                onChange={(e) => setNewEntry({ ...newEntry, meal: e.target.value as FoodEntry["meal"] })}
                className="flex-1 h-9 px-3 rounded-md border border-input bg-background text-sm"
              >
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
              </select>
              <Button onClick={addEntry} size="sm" className="h-9">
                Add
              </Button>
            </div>
          </div>
        )}

        {/* Food Entries */}
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {entries.map((entry) => {
            const Icon = mealIcons[entry.meal]
            return (
              <div
                key={entry.id}
                className="flex items-center justify-between p-2 rounded-lg bg-muted/20 group"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-md bg-muted/50 ${mealColors[entry.meal]}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{entry.name}</p>
                    <p className="text-xs text-muted-foreground">{entry.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{entry.calories} kcal</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeEntry(entry.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
