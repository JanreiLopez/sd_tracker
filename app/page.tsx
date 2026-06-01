"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { GoalsList } from "@/components/dashboard/goals-list"
import { HabitsTracker } from "@/components/dashboard/habits-tracker"
import { SkillsProgress } from "@/components/dashboard/skills-progress"
import { ActivityChart } from "@/components/dashboard/activity-chart"
import { RecentAchievements } from "@/components/dashboard/recent-achievements"
import { AddItemDialog } from "@/components/dashboard/add-item-dialog"
import { HeatmapCalendar } from "@/components/dashboard/heatmap-calendar"
import { LifeAreas } from "@/components/dashboard/life-areas"
import { CalorieTracker } from "@/components/dashboard/calorie-tracker"
import { ChatBot } from "@/components/dashboard/chat-bot"

const initialGoals = [
  {
    id: "1",
    title: "Complete React Advanced Course",
    category: "Learning",
    progress: 75,
    deadline: "Jun 30, 2026",
    status: "in-progress" as const,
  },
  {
    id: "2",
    title: "Run a Half Marathon",
    category: "Health",
    progress: 45,
    deadline: "Aug 15, 2026",
    status: "in-progress" as const,
  },
  {
    id: "3",
    title: "Read 24 Books This Year",
    category: "Personal",
    progress: 62,
    deadline: "Dec 31, 2026",
    status: "in-progress" as const,
  },
  {
    id: "4",
    title: "Save $10,000 Emergency Fund",
    category: "Finance",
    progress: 100,
    deadline: "May 1, 2026",
    status: "completed" as const,
  },
]

const initialHabits = [
  { id: "1", name: "Morning Meditation", streak: 21, completedToday: true, frequency: "Daily" },
  { id: "2", name: "Read for 30 minutes", streak: 14, completedToday: false, frequency: "Daily" },
  { id: "3", name: "Exercise", streak: 8, completedToday: true, frequency: "Daily" },
  { id: "4", name: "Journal Entry", streak: 5, completedToday: false, frequency: "Daily" },
  { id: "5", name: "Learn New Vocabulary", streak: 12, completedToday: false, frequency: "Daily" },
]

const initialSkills = [
  { id: "1", name: "JavaScript", level: 7, maxLevel: 10, category: "Technical", hoursLogged: 245 },
  { id: "2", name: "Public Speaking", level: 4, maxLevel: 10, category: "Business", hoursLogged: 56 },
  { id: "3", name: "Spanish", level: 3, maxLevel: 10, category: "Language", hoursLogged: 78 },
  { id: "4", name: "Guitar", level: 5, maxLevel: 10, category: "Creative", hoursLogged: 120 },
]

const activityData = [
  { date: "Mon", activities: 8, goals: 2 },
  { date: "Tue", activities: 12, goals: 3 },
  { date: "Wed", activities: 10, goals: 2 },
  { date: "Thu", activities: 15, goals: 4 },
  { date: "Fri", activities: 9, goals: 3 },
  { date: "Sat", activities: 6, goals: 1 },
  { date: "Sun", activities: 11, goals: 3 },
]

const achievements = [
  {
    id: "1",
    title: "Early Bird",
    description: "Complete morning routine for 7 days",
    icon: "star" as const,
    earnedAt: "2 days ago",
    rarity: "common" as const,
  },
  {
    id: "2",
    title: "Goal Crusher",
    description: "Complete 10 goals in a month",
    icon: "trophy" as const,
    earnedAt: "1 week ago",
    rarity: "rare" as const,
  },
  {
    id: "3",
    title: "Streak Master",
    description: "Maintain a 21-day habit streak",
    icon: "zap" as const,
    earnedAt: "Today",
    rarity: "epic" as const,
  },
]

const pageTitles: Record<string, string> = {
  overview: "Overview",
  goals: "Goals",
  habits: "Habits",
  skills: "Skills",
}

export default function DevelopmentTracker() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [goals, setGoals] = useState(initialGoals)
  const [habits, setHabits] = useState(initialHabits)
  const [skills, setSkills] = useState(initialSkills)

  const handleToggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              status: goal.status === "completed" ? "in-progress" : "completed",
              progress: goal.status === "completed" ? 75 : 100,
            }
          : goal
      )
    )
  }

  const handleToggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              completedToday: !habit.completedToday,
              streak: !habit.completedToday ? habit.streak + 1 : habit.streak,
            }
          : habit
      )
    )
  }

  const handleAddGoal = (goal: { title: string; category: string; deadline: string }) => {
    const newGoal = {
      id: Date.now().toString(),
      title: goal.title,
      category: goal.category,
      progress: 0,
      deadline: new Date(goal.deadline).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      status: "pending" as const,
    }
    setGoals((prev) => [newGoal, ...prev])
  }

  const handleAddHabit = (habit: { name: string; frequency: string }) => {
    const newHabit = {
      id: Date.now().toString(),
      name: habit.name,
      streak: 0,
      completedToday: false,
      frequency: habit.frequency,
    }
    setHabits((prev) => [newHabit, ...prev])
  }

  const handleAddSkill = (skill: { name: string; category: string }) => {
    const newSkill = {
      id: Date.now().toString(),
      name: skill.name,
      level: 1,
      maxLevel: 10,
      category: skill.category,
      hoursLogged: 0,
    }
    setSkills((prev) => [newSkill, ...prev])
  }

  const completedGoalsCount = goals.filter((g) => g.status === "completed").length
  const currentStreak = Math.max(...habits.map((h) => h.streak))
  const totalPoints = 2450

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <main
        className={cn(
          "transition-all duration-300",
          "lg:ml-56",
          sidebarCollapsed && "lg:ml-16"
        )}
      >
        <Header 
          title={pageTitles[activeTab]} 
          onAddNew={() => setDialogOpen(true)} 
          onMenuClick={() => setMobileMenuOpen(true)}
        />

        <div className="p-6 space-y-6">
          {activeTab === "overview" && (
            <>
              <StatsCards
                goalsCompleted={completedGoalsCount}
                currentStreak={currentStreak}
                skillsLearning={skills.length}
                totalPoints={totalPoints}
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ActivityChart data={activityData} />
                <CalorieTracker />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LifeAreas />
                <RecentAchievements achievements={achievements} />
              </div>

              <HeatmapCalendar />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <GoalsList goals={goals.slice(0, 3)} onToggleGoal={handleToggleGoal} />
                <HabitsTracker habits={habits.slice(0, 4)} onToggleHabit={handleToggleHabit} />
                <SkillsProgress skills={skills.slice(0, 3)} />
              </div>
            </>
          )}

          {activeTab === "goals" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GoalsList goals={goals} onToggleGoal={handleToggleGoal} />
              <div className="space-y-6">
                <StatsCards
                  goalsCompleted={completedGoalsCount}
                  currentStreak={currentStreak}
                  skillsLearning={skills.length}
                  totalPoints={totalPoints}
                />
              </div>
            </div>
          )}

          {activeTab === "habits" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <HabitsTracker habits={habits} onToggleHabit={handleToggleHabit} />
              <ActivityChart data={activityData} />
            </div>
          )}

          {activeTab === "skills" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SkillsProgress skills={skills} />
              <RecentAchievements achievements={achievements} />
            </div>
          )}
        </div>
      </main>

      <AddItemDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onAddGoal={handleAddGoal}
        onAddHabit={handleAddHabit}
        onAddSkill={handleAddSkill}
      />

      <ChatBot />
    </div>
  )
}
