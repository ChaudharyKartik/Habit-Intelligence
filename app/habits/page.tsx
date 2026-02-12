"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Plus, Search, Save, ArrowRight, Trophy, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { toast } from "@/components/ui/use-toast"

// Import our custom hook for storing habits in localStorage
import { useLocalStorage } from "@/hooks/use-local-storage"
import { ProfileAvatar } from "@/components/profile-avatar"

// Sample habit categories
const categories = [
  { id: "learning", name: "Learning", color: "bg-blue-500", icon: "📚" },
  { id: "health", name: "Health", color: "bg-green-500", icon: "💪" },
  { id: "mindfulness", name: "Mindfulness", color: "bg-purple-500", icon: "🧘" },
  { id: "social", name: "Social", color: "bg-pink-500", icon: "👥" },
  { id: "spiritual", name: "Spiritual", color: "bg-yellow-500", icon: "✨" },
  { id: "productivity", name: "Productivity", color: "bg-orange-500", icon: "⚡" },
]

// Sample default habits
const defaultHabits = [
  {
    id: 1,
    name: "Read a Book",
    description: "Read at least 20 pages",
    category: "learning",
    xp: 50,
    difficulty: "medium",
    frequency: "daily",
    matchPercentage: 92,
  },
  {
    id: 2,
    name: "Meditate",
    description: "Meditate for 10 minutes",
    category: "mindfulness",
    xp: 30,
    difficulty: "easy",
    frequency: "daily",
    matchPercentage: 85,
  },
  {
    id: 3,
    name: "Workout",
    description: "30 minutes of exercise",
    category: "health",
    xp: 70,
    difficulty: "hard",
    frequency: "daily",
    matchPercentage: 78,
  },
  {
    id: 4,
    name: "Learn a Language",
    description: "Practice for 15 minutes",
    category: "learning",
    xp: 40,
    difficulty: "medium",
    frequency: "daily",
    matchPercentage: 88,
  },
  {
    id: 5,
    name: "Journal",
    description: "Write about your day",
    category: "mindfulness",
    xp: 25,
    difficulty: "easy",
    frequency: "daily",
    matchPercentage: 76,
  },
  {
    id: 6,
    name: "Drink Water",
    description: "Drink 8 glasses of water",
    category: "health",
    xp: 20,
    difficulty: "easy",
    frequency: "daily",
    matchPercentage: 95,
  },
]

// Initial habits if none in localStorage
const initialMyHabits = [
  {
    id: 101,
    name: "Code for 1 hour",
    description: "Work on personal projects",
    category: "learning",
    xp: 60,
    difficulty: "medium",
    frequency: "daily",
    streak: 12,
    nextLevelAt: 15,
  },
  {
    id: 102,
    name: "Morning Run",
    description: "Run for 20 minutes",
    category: "health",
    xp: 50,
    difficulty: "medium",
    frequency: "daily",
    streak: 8,
    nextLevelAt: 10,
  },
  {
    id: 103,
    name: "Practice Guitar",
    description: "Practice for 30 minutes",
    category: "learning",
    xp: 40,
    difficulty: "medium",
    frequency: "daily",
    streak: 5,
    nextLevelAt: 7,
  },
]

// XP calculation based on difficulty and frequency
const calculateXP = (difficulty, frequency) => {
  // Base XP values by difficulty
  const difficultyXP = {
    easy: 25,
    medium: 50,
    hard: 75,
    boss: 100,
  }

  // Frequency multipliers
  const frequencyMultiplier = {
    daily: 1,
    weekly: 5,
    weekdays: 0.8,
    weekends: 2,
    custom: 1.2,
  }

  return Math.round(difficultyXP[difficulty] * frequencyMultiplier[frequency])
}

export default function HabitsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [myHabits, setMyHabits] = useLocalStorage("myHabits", initialMyHabits)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [animatingHabit, setAnimatingHabit] = useState<number | null>(null)
  const [newHabit, setNewHabit] = useState({
    name: "",
    description: "",
    category: "",
    difficulty: "medium",
    frequency: "daily",
    xpValue: 50,
  })

  // Clean up animation state when component unmounts
  useEffect(() => {
    return () => {
      setAnimatingHabit(null)
    }
  }, [])

  // Update XP value when difficulty or frequency changes
  useEffect(() => {
    if (newHabit.difficulty && newHabit.frequency) {
      const calculatedXP = calculateXP(newHabit.difficulty, newHabit.frequency)
      setNewHabit((prev) => ({ ...prev, xpValue: calculatedXP }))
    }
  }, [newHabit.difficulty, newHabit.frequency])

  const filteredDefaultHabits = defaultHabits.filter(
    (habit) =>
      (selectedCategory === "all" || habit.category === selectedCategory) &&
      (habit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        habit.description.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const filteredMyHabits = myHabits.filter(
    (habit) =>
      (selectedCategory === "all" || habit.category === selectedCategory) &&
      (habit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        habit.description.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const handleNewHabitChange = (field, value) => {
    setNewHabit({ ...newHabit, [field]: value })
  }

  const handleCreateHabit = () => {
    // Validate form
    if (!newHabit.name.trim() || !newHabit.description.trim() || !newHabit.category) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    // Create new habit
    const newHabitObj = {
      id: Date.now(), // Generate a unique ID
      name: newHabit.name.trim(),
      description: newHabit.description.trim(),
      category: newHabit.category,
      xp: newHabit.xpValue,
      difficulty: newHabit.difficulty,
      frequency: newHabit.frequency,
      streak: 0,
      nextLevelAt: 5,
    }

    // Add to my habits
    setMyHabits((prev) => [newHabitObj, ...prev])

    // Set animating habit for add animation
    setAnimatingHabit(newHabitObj.id)

    // Reset animation after 2 seconds
    setTimeout(() => {
      setAnimatingHabit(null)
    }, 2000)

    // Reset form and close dialog
    setNewHabit({
      name: "",
      description: "",
      category: "",
      difficulty: "medium",
      frequency: "daily",
      xpValue: 50,
    })

    setDialogOpen(false)

    // Show success toast
    toast({
      title: "Habit created!",
      description: (
        <div className="flex items-center gap-2">
          <span>{`"${newHabitObj.name}" has been added to your habits.`}</span>
          <Sparkles className="h-4 w-4 text-yellow-400" />
        </div>
      ),
    })
  }

  const handleAddDiscoveredHabit = (habit) => {
    // Check if habit already exists
    const exists = myHabits.some((h) => h.name === habit.name)

    if (exists) {
      toast({
        title: "Habit already exists",
        description: `"${habit.name}" is already in your habits.`,
        variant: "destructive",
      })
      return
    }

    // Create new habit from discovered one
    const newHabitObj = {
      ...habit,
      id: Date.now(), // Generate a unique ID
      streak: 0,
      nextLevelAt: 5,
    }

    // Add to my habits
    setMyHabits((prev) => [newHabitObj, ...prev])

    // Set animating habit for add animation
    setAnimatingHabit(habit.id)

    // Reset animation after 2 seconds
    setTimeout(() => {
      setAnimatingHabit(null)
    }, 2000)

    // Show success toast
    toast({
      title: "Habit added!",
      description: (
        <div className="flex items-center gap-2">
          <span>{`"${habit.name}" has been added to your habits.`}</span>
          <Sparkles className="h-4 w-4 text-yellow-400" />
        </div>
      ),
    })
  }

  return (
    <div className="min-h-screen text-white px-4 md:px-16 py-8">
      {/* Header */}
      <header className="flex justify-between items-center py-4 px-4 glassmorphism-header rounded-xl mb-4">
        <div className="text-3xl font-bold tracking-wider">HABIT AI</div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center overflow-hidden transition-transform hover:scale-110">
              <ProfileAvatar className="w-full h-full" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-medium">Pratham Gupta</div>
              <div className="text-xs text-gray-400">prathamgupta@gmail.com</div>
            </div>
          </div>
          <Link
            href="/leaderboard"
            className="glassmorphism-badge p-2 rounded-full transition-all hover:shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:scale-110"
          >
            <Trophy className="w-5 h-5 text-yellow-400" />
          </Link>
        </div>
      </header>

      {/* Navigation */}
      <nav className="flex gap-4 mt-4 overflow-x-auto pb-2 px-4 py-2 glassmorphism-nav rounded-xl">
        <Link href="/" className="px-4 py-2 font-medium transition-all hover:bg-gray-800 hover:rounded-lg">
          Home
        </Link>
        <Link
          href="/habits"
          className="bg-white text-black px-4 py-2 rounded-lg font-medium transition-transform hover:scale-105"
        >
          Habits
        </Link>
        <Link href="/leaderboard" className="px-4 py-2 font-medium transition-all hover:bg-gray-800 hover:rounded-lg">
          Leaderboard
        </Link>
        <Link href="/analytics" className="px-4 py-2 font-medium transition-all hover:bg-gray-800 hover:rounded-lg">
          Analytics
        </Link>
      </nav>

      {/* Main Content */}
      <div className="mt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold">Habits</h1>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search habits..."
                className="pl-10 glassmorphism-input text-white placeholder:text-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="glassmorphism-select text-white w-full sm:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="glassmorphism-select text-white">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    <div className="flex items-center gap-2">
                      <span>{category.icon}</span>
                      <span>{category.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="glassmorphism-button text-white transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-105">
                  <Plus className="h-4 w-4 mr-2" /> Create Habit
                </Button>
              </DialogTrigger>
              <DialogContent className="glassmorphism-dialog text-white sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Create New Habit</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <label htmlFor="name">Habit Name</label>
                    <Input
                      id="name"
                      placeholder="e.g., Morning Meditation"
                      className="glassmorphism-input text-white placeholder:text-gray-400"
                      value={newHabit.name}
                      onChange={(e) => handleNewHabitChange("name", e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="description">Description</label>
                    <Input
                      id="description"
                      placeholder="e.g., Meditate for 10 minutes after waking up"
                      className="glassmorphism-input text-white placeholder:text-gray-400"
                      value={newHabit.description}
                      onChange={(e) => handleNewHabitChange("description", e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="category">Category</label>
                    <Select
                      value={newHabit.category}
                      onValueChange={(value) => handleNewHabitChange("category", value)}
                    >
                      <SelectTrigger id="category" className="glassmorphism-select text-white">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent className="glassmorphism-select text-white">
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            <div className="flex items-center gap-2">
                              <span>{category.icon}</span>
                              <span>{category.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="difficulty">Difficulty</label>
                    <Select
                      value={newHabit.difficulty}
                      onValueChange={(value) => handleNewHabitChange("difficulty", value)}
                    >
                      <SelectTrigger id="difficulty" className="glassmorphism-select text-white">
                        <SelectValue placeholder="Select difficulty" />
                      </SelectTrigger>
                      <SelectContent className="glassmorphism-select text-white">
                        <SelectItem value="easy">Easy (25 XP)</SelectItem>
                        <SelectItem value="medium">Medium (50 XP)</SelectItem>
                        <SelectItem value="hard">Hard (75 XP)</SelectItem>
                        <SelectItem value="boss">Boss Level (100 XP)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="frequency">Frequency</label>
                    <Select
                      value={newHabit.frequency}
                      onValueChange={(value) => handleNewHabitChange("frequency", value)}
                    >
                      <SelectTrigger id="frequency" className="glassmorphism-select text-white">
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent className="glassmorphism-select text-white">
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="weekdays">Weekdays</SelectItem>
                        <SelectItem value="weekends">Weekends</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <div className="flex justify-between">
                      <label htmlFor="xp">XP Value: {newHabit.xpValue}</label>
                      <span className="text-xs text-blue-400">Auto-calculated based on difficulty & frequency</span>
                    </div>
                    <Slider
                      id="xp"
                      min={10}
                      max={100}
                      step={5}
                      value={[newHabit.xpValue]}
                      disabled={true}
                      className="py-4"
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>10 XP</span>
                      <span>100 XP</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    className="glassmorphism-button bg-transparent text-white"
                    onClick={() => setDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="glassmorphism-button text-white transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-105"
                    onClick={handleCreateHabit}
                  >
                    <Save className="h-4 w-4 mr-2" /> Save Habit
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Tabs defaultValue="my-habits" className="w-full">
          <TabsList className="glassmorphism-tabs mb-6">
            <TabsTrigger
              value="my-habits"
              className="data-[state=active]:glassmorphism-tab-active data-[state=active]:text-white transition-all hover:opacity-90"
            >
              My Habits
            </TabsTrigger>
            <TabsTrigger
              value="discover"
              className="data-[state=active]:glassmorphism-tab-active data-[state=active]:text-white transition-all hover:opacity-90"
            >
              Discover
            </TabsTrigger>
          </TabsList>

          <TabsContent value="my-habits" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMyHabits.map((habit) => {
                const category = categories.find((c) => c.id === habit.category)
                return (
                  <div
                    key={habit.id}
                    className={`glassmorphism-habit rounded-xl p-4 transition-all ${
                      animatingHabit === habit.id
                        ? "shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-[1.02]"
                        : "hover:border-gray-700/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.02]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 ${category?.color || "bg-gray-600"} rounded-full flex items-center justify-center text-xl transition-transform hover:scale-110`}
                      >
                        {category?.icon || "🔄"}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-lg">{habit.name}</div>
                        <div className="text-sm text-gray-400">{habit.description}</div>

                        <div className="flex flex-wrap gap-2 mt-3">
                          <span
                            className={`glassmorphism-badge text-xs px-2 py-1 rounded-full flex items-center gap-1`}
                          >
                            <span className={`w-3 h-3 ${category?.color} rounded-full`}></span>
                            {category?.name}
                          </span>
                          <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full flex items-center gap-1">
                            <span className="text-orange-500">🔥</span>
                            {habit.streak} Days Streak
                          </span>
                          <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full">{habit.xp} XP</span>
                        </div>

                        <div className="mt-4">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Level Progress</span>
                            <span>
                              {habit.streak}/{habit.nextLevelAt}
                            </span>
                          </div>
                          <div className="h-2 bg-gray-700 rounded-full">
                            <div
                              className="h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                              style={{ width: `${(habit.streak / habit.nextLevelAt) * 100}%` }}
                            ></div>
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            Next level: {habit.nextLevelAt - habit.streak} days to go
                          </div>
                        </div>

                        {/* Animation for newly added habit */}
                        {animatingHabit === habit.id && (
                          <div className="mt-2 flex items-center gap-2 text-green-400">
                            <Sparkles className="h-4 w-4 animate-pulse" />
                            <span className="text-sm font-medium animate-pulse">New Habit Added!</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}

              {filteredMyHabits.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-10 glassmorphism-habit rounded-xl">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-xl font-medium mb-2">No habits found</h3>
                  <p className="text-gray-400 text-center max-w-md mb-4">
                    {searchTerm ? "Try a different search term or category filter" : "You haven't added any habits yet"}
                  </p>
                  <Button
                    className="glassmorphism-button text-white transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-105"
                    onClick={() => setDialogOpen(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" /> Create Your First Habit
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="discover" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDefaultHabits.map((habit) => {
                const category = categories.find((c) => c.id === habit.category)
                return (
                  <div
                    key={habit.id}
                    className={`glassmorphism-habit rounded-xl p-4 transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.02] cursor-pointer ${
                      animatingHabit === habit.id ? "shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-[1.02]" : ""
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-10 h-10 ${category?.color || "bg-gray-600"} rounded-full flex items-center justify-center text-xl transition-transform hover:scale-110`}
                        >
                          {category?.icon || "🔄"}
                        </div>
                        <div>
                          <div className="font-medium text-lg">{habit.name}</div>
                          <div className="text-sm text-gray-400">{habit.description}</div>

                          <div className="flex flex-wrap gap-2 mt-3">
                            <span
                              className={`glassmorphism-badge text-xs px-2 py-1 rounded-full flex items-center gap-1`}
                            >
                              <span className={`w-3 h-3 ${category?.color} rounded-full`}></span>
                              {category?.name}
                            </span>
                            <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full">{habit.xp} XP</span>
                            <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full capitalize">
                              {habit.difficulty}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="glassmorphism-badge text-xs px-2 py-1 rounded-full whitespace-nowrap">
                        {habit.matchPercentage}% match
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap justify-between gap-2">
                      <Button
                        className="glassmorphism-button text-white transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-105"
                        onClick={() => handleAddDiscoveredHabit(habit)}
                      >
                        <Plus className="h-3 w-3 mr-1" /> Add to My Habits
                      </Button>
                      <Button
                        variant="outline"
                        className="glassmorphism-button text-white text-sm h-8 transition-all hover:scale-105 bg-transparent"
                      >
                        Details <ArrowRight className="h-3 w-3 ml-1" />
                      </Button>
                    </div>

                    {/* Animation for adding habit */}
                    {animatingHabit === habit.id && (
                      <div className="mt-2 flex items-center gap-2 text-green-400">
                        <Sparkles className="h-4 w-4 animate-pulse" />
                        <span className="text-sm font-medium animate-pulse">Added to My Habits!</span>
                      </div>
                    )}
                  </div>
                )
              })}

              {filteredDefaultHabits.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-10 glassmorphism-habit rounded-xl">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-xl font-medium mb-2">No habits found</h3>
                  <p className="text-gray-400 text-center max-w-md">Try a different search term or category filter</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
