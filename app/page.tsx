"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Trophy, ThumbsUp, ThumbsDown, Plus, Clock, Check, Sparkles } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { ProfileAvatar } from "@/components/profile-avatar"
import Image from "next/image"

// Import our custom hook for storing habits in localStorage
import { useLocalStorage } from "@/hooks/use-local-storage"

export default function Home() {
  const router = useRouter()

  // State for tracking checked habits
  const [checkedHabits, setCheckedHabits] = useState({
    1: false,
    2: true,
    3: false,
  })

  // State for animation
  const [animatingHabit, setAnimatingHabit] = useState<number | null>(null)

  // Use localStorage to persist habits across pages
  const [myHabits, setMyHabits] = useLocalStorage("myHabits", [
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
  ])

  // Sample suggested habits
  const suggestedHabits = [
    {
      id: 1,
      name: "Drink Water",
      description: "Set reminders to drink water throughout the day",
      note: "You've mentioned wanting to stay hydrated in your journal entries",
      category: "health",
      matchPercentage: 78,
      xp: 25,
      difficulty: "easy",
      frequency: "daily",
    },
    {
      id: 2,
      name: "Learn Laravel",
      description: "Set reminders to dedicate 1 hrs of learning throughout the day",
      note: "According to your tech stack you should next learn this",
      category: "learning",
      matchPercentage: 98,
      xp: 50,
      difficulty: "medium",
      frequency: "daily",
    },
  ]

  // Clean up animation state when component unmounts
  useEffect(() => {
    return () => {
      setAnimatingHabit(null)
    }
  }, [])

  // Handle checkbox change
  const handleCheckboxChange = (habitId) => {
    setCheckedHabits((prev) => {
      const newState = { ...prev, [habitId]: !prev[habitId] }

      // Show toast notification and animation
      if (newState[habitId]) {
        // Set animating habit for XP gain animation
        setAnimatingHabit(habitId)

        // Reset animation after 2 seconds
        setTimeout(() => {
          setAnimatingHabit(null)
        }, 2000)

        toast({
          title: "Habit completed!",
          description: "You've earned XP for completing this habit.",
        })
      }

      return newState
    })
  }

  // Handle adding a suggested habit
  const handleAddHabit = (habit) => {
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

    // Create new habit object
    const newHabit = {
      id: Date.now(),
      name: habit.name,
      description: habit.description,
      category: habit.category,
      xp: habit.xp,
      difficulty: habit.difficulty,
      frequency: habit.frequency,
      streak: 0,
      nextLevelAt: 5,
    }

    // Add to myHabits
    setMyHabits((prev) => [newHabit, ...prev])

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
            <div>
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
        <Link
          href="/"
          className="bg-white text-black px-4 py-2 rounded-lg font-medium transition-transform hover:scale-105"
        >
          Home
        </Link>
        <Link href="/habits" className="px-4 py-2 font-medium transition-all hover:bg-gray-800 hover:rounded-lg">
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
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mt-8">
        {/* Welcome Card */}
        <div className="flex flex-col md:justify-end md:col-span-5 glassmorphism-welcome text-white px-6 py-8 rounded-xl relative overflow-hidden transition-transform hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:scale-[1.02]">
          {/* Animated SVG in top right */}
          <div className="absolute top-0 right-0 w-32 h-32 md:w-40 md:h-40 overflow-hidden">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path
                fill="#3B82F6"
                d="M45.7,-76.2C59.9,-69.5,72.4,-58.3,79.5,-44.3C86.6,-30.3,88.3,-13.3,85.6,2.7C82.9,18.7,75.8,33.7,65.8,46.3C55.8,58.9,42.8,69.1,28.7,74.9C14.5,80.7,-0.9,82.1,-16.2,78.9C-31.6,75.8,-46.9,68.1,-58.3,56.6C-69.7,45.1,-77.1,29.8,-80.8,13.2C-84.5,-3.4,-84.4,-21.2,-77.8,-36.2C-71.2,-51.2,-58.1,-63.3,-43.6,-69.8C-29.1,-76.3,-14.6,-77.2,0.8,-78.5C16.1,-79.9,31.5,-82.8,45.7,-76.2Z"
                transform="translate(100 100)"
                className="animate-blob"
              />
            </svg>
            <svg
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full absolute top-0 left-0"
              style={{ animationDelay: "1s" }}
            >
              <path
                fill="#A855F7"
                d="M42.8,-75.1C54.9,-67.2,64.2,-54.8,71.6,-41.3C79,-27.8,84.5,-13.9,83.2,-0.7C81.9,12.4,73.9,24.9,65.1,35.7C56.3,46.5,46.8,55.7,35.5,62.8C24.2,69.9,11.1,74.8,-2.4,78.3C-15.9,81.8,-31.8,83.8,-44.8,77.7C-57.8,71.6,-67.9,57.3,-74.1,42.3C-80.3,27.3,-82.6,11.7,-81.1,-3.4C-79.6,-18.5,-74.3,-33,-65.6,-44.9C-56.9,-56.8,-44.8,-66.1,-31.9,-73.2C-19,-80.3,-5.2,-85.2,7.9,-83.8C21,-82.4,30.7,-83,42.8,-75.1Z"
                transform="translate(100 100)"
                className="animate-blob"
              />
            </svg>
            <svg
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full absolute top-0 left-0"
              style={{ animationDelay: "2s" }}
            >
              <path
                fill="#EC4899"
                d="M39.2,-65.2C52.9,-59.5,67.7,-52.8,76.1,-41.2C84.5,-29.6,86.5,-13.1,83.8,2.7C81.1,18.5,73.6,33.5,63.5,45.8C53.3,58.1,40.5,67.6,26.3,73.3C12.2,79,-3.4,80.9,-17.4,76.7C-31.3,72.5,-43.7,62.2,-54.4,50.5C-65.1,38.8,-74.1,25.7,-78.3,10.8C-82.5,-4.1,-81.9,-20.8,-74.9,-34.2C-67.9,-47.6,-54.5,-57.7,-40.6,-63.3C-26.7,-68.9,-12.3,-70.1,0.6,-71.1C13.5,-72.1,25.5,-70.9,39.2,-65.2Z"
                transform="translate(100 100)"
                className="animate-blob"
              />
            </svg>
          </div>

          <div className="space-y-4 z-10">
            <div className="text-gray-300 text-lg">Good Morning,</div>
            <div>
              <span className="text-2xl font-bold block">Pratham today you have 6 Major tasks</span>
              <div className="flex flex-wrap items-baseline mt-1">
                <span className="text-xl">which can boost your</span>
                <span className="text-xl text-gray-300 mx-1">exp to</span>
                <span className="text-xl font-bold">850</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-6">
              <span className="text-orange-500 text-6xl">🔥</span>
              <div className="flex flex-col">
                <div className="text-sm">On 10 Day Streak</div>
                <div className="text-sm">
                  Reward:{" "}
                  <a href="#" className="text-blue-300 font-medium underline hover:text-blue-200 transition-colors">
                    Strength Orb
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Card */}
        <div className="md:col-span-3 glassmorphism-profile rounded-xl overflow-hidden transition-transform hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-[1.02]">
          <div className="relative w-full h-full aspect-[3/4]">
            <Image
              src="https://images.unsplash.com/photo-1744023238070-062811b3a702?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI0fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D"
              fill
              alt="Profile Picture"
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-transparent p-4 text-white">
              <p className="text-sm text-gray-300">Level 34 • Premium Member</p>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="md:col-span-4 glassmorphism-stats rounded-xl px-4 py-8 transition-transform hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-[1.02]">
          <h2 className="text-xl font-bold mb-4">Stats</h2>

          <div className="space-y-4">
            {["Exp Level", "Learning", "Health", "Mindfulness", "Social", "Spiritual"].map((stat) => (
              <div key={stat} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{stat}</span>
                  <span>690/1000</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div className="h-2 bg-gradient-to-r from-violet-400 to-blue-500 rounded-full w-[69%]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks Section */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {[1, 2, 3].map((id) => (
            <div
              key={id}
              className={`glassmorphism-task rounded-xl p-4 transition-all ${
                animatingHabit === id
                  ? "shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-[1.02]"
                  : "hover:border-gray-700/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.02]"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 cursor-pointer"
                  checked={checkedHabits[id]}
                  onChange={() => handleCheckboxChange(id)}
                />
                <div className="flex-1">
                  <div className={`font-medium ${checkedHabits[id] ? "line-through text-gray-500" : ""}`}>
                    {id === 1 && "Read a Book"}
                    {id === 2 && "Code for 30 mins"}
                    {id === 3 && "Meditate"}
                  </div>
                  <div className={`text-sm ${checkedHabits[id] ? "text-gray-500" : "text-gray-400"}`}>
                    {id === 1 && "Read at least 20 pages"}
                    {id === 2 && "Work on personal project"}
                    {id === 3 && "10 minutes of mindfulness"}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                      {id === 3 ? "Mindfulness" : "Learning"}
                    </span>
                    <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <span className="text-orange-500">🔥</span>
                      {id === 3 ? "8" : "12"} Days Streak
                    </span>
                    <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {id === 3 ? "19:00" : "17:40"}
                    </span>
                  </div>

                  {/* XP Gain Animation */}
                  {animatingHabit === id && (
                    <div className="mt-2 flex items-center gap-2 text-green-400">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-sm font-medium">+{id === 1 ? "50" : id === 2 ? "60" : "30"} XP</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {suggestedHabits.map((habit) => (
            <div
              key={habit.id}
              className={`glassmorphism-task rounded-xl p-4 transition-all ${
                animatingHabit === habit.id
                  ? "shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-[1.02]"
                  : "hover:border-gray-700/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.02]"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium">{habit.name}</h3>
                  <p className="text-sm text-gray-400">{habit.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{habit.note}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                      {habit.category}
                    </span>
                    <span className="glassmorphism-badge text-xs px-2 py-1 rounded-full">Your Domain</span>
                  </div>
                </div>
                <div className="glassmorphism-badge text-xs px-2 py-1 rounded-full whitespace-nowrap">
                  {habit.matchPercentage}% match
                </div>
              </div>
              <div className="flex flex-wrap justify-between mt-4 gap-2">
                <button
                  className="glassmorphism-button flex items-center gap-1 text-sm px-3 py-1.5 rounded-md transition-all hover:shadow-[0_0_10px_rgba(59,130,246,0.5)] hover:scale-105"
                  onClick={() => handleAddHabit(habit)}
                >
                  <Plus className="w-4 h-4" /> Add this habit
                </button>
                <div className="flex gap-2">
                  <button className="glassmorphism-badge p-1 rounded hover:bg-gray-800 transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                  </button>
                  <button className="glassmorphism-badge p-1 rounded hover:bg-gray-800 transition-colors">
                    <ThumbsDown className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add Animation */}
              {animatingHabit === habit.id && (
                <div className="mt-2 flex items-center gap-2 text-green-400">
                  <Check className="h-4 w-4" />
                  <span className="text-sm font-medium animate-pulse">Added to My Habits!</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
