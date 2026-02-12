"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, ChevronLeft, ChevronRight, BarChart3, TrendingUp, Trophy, Sparkles, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProfileAvatar } from "@/components/profile-avatar"
import { BarChart } from "@/components/charts/bar-chart"
import { LineChart } from "@/components/charts/line-chart"
import { DonutChart } from "@/components/charts/donut-chart"

// Mock data for charts
const weeklyCompletionData = [
  { label: "Mon", value: 5, total: 6 },
  { label: "Tue", value: 4, total: 6 },
  { label: "Wed", value: 6, total: 6 },
  { label: "Thu", value: 3, total: 6 },
  { label: "Fri", value: 5, total: 6 },
  { label: "Sat", value: 4, total: 5 },
  { label: "Sun", value: 2, total: 4 },
]

const categoryDistribution = [
  { label: "Learning", value: 35, color: "#3b82f6" },
  { label: "Health", value: 25, color: "#22c55e" },
  { label: "Mindfulness", value: 15, color: "#a855f7" },
  { label: "Social", value: 10, color: "#ec4899" },
  { label: "Spiritual", value: 5, color: "#eab308" },
  { label: "Productivity", value: 10, color: "#f97316" },
]

const streakData = [
  { label: "Week 1", value: 3 },
  { label: "Week 2", value: 5 },
  { label: "Week 3", value: 7 },
  { label: "Week 4", value: 10 },
  { label: "Week 5", value: 12 },
  { label: "Week 6", value: 15 },
  { label: "Week 7", value: 17 },
]

const xpData = [
  { label: "Week 1", value: 350 },
  { label: "Week 2", value: 420 },
  { label: "Week 3", value: 380 },
  { label: "Week 4", value: 510 },
  { label: "Week 5", value: 470 },
  { label: "Week 6", value: 520 },
  { label: "Week 7", value: 580 },
]

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("streak")
  const [mainTab, setMainTab] = useState("analytics")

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
        <Link href="/habits" className="px-4 py-2 font-medium transition-all hover:bg-gray-800 hover:rounded-lg">
          Habits
        </Link>
        <Link href="/leaderboard" className="px-4 py-2 font-medium transition-all hover:bg-gray-800 hover:rounded-lg">
          Leaderboard
        </Link>
        <Link
          href="/analytics"
          className="bg-white text-black px-4 py-2 rounded-lg font-medium transition-transform hover:scale-105"
        >
          Analytics
        </Link>
      </nav>

      {/* Main Content */}
      <div className="mt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          {/* Main Tab Switcher */}
          <Tabs defaultValue="analytics" className="w-full md:w-auto" value={mainTab} onValueChange={setMainTab}>
            <TabsList className="glassmorphism-tabs">
              <TabsTrigger
                value="analytics"
                className="data-[state=active]:glassmorphism-tab-active data-[state=active]:text-white transition-all hover:opacity-90 flex items-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger
                value="ai"
                className="data-[state=active]:glassmorphism-tab-active data-[state=active]:text-white transition-all hover:opacity-90 flex items-center gap-2"
              >
                <Crown className="w-4 h-4 text-yellow-400" />
                A.I.
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 glassmorphism-button transition-all hover:bg-gray-700 hover:scale-110 bg-transparent text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2 glassmorphism-button px-3 py-1 rounded-md">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-white">This Week</span>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 glassmorphism-button transition-all hover:bg-gray-700 hover:scale-110 bg-transparent text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Select defaultValue="week">
              <SelectTrigger className="glassmorphism-select text-white w-[120px] transition-all hover:bg-gray-700">
                <SelectValue placeholder="Time Frame" />
              </SelectTrigger>
              <SelectContent className="glassmorphism-select text-white">
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="year">Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs value={mainTab} onValueChange={setMainTab} className="w-full">
          <TabsContent value="analytics" className="mt-0">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card className="glassmorphism-analytics transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.02]">
                <CardHeader className="pb-2">
                  <CardDescription className="text-gray-400">Completion Rate</CardDescription>
                  <CardTitle className="text-2xl text-white">85%</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-1000"
                      style={{ width: "85%", animation: "progressFill 1.5s ease-out" }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-400 mt-2">This week</div>
                </CardContent>
              </Card>

              <Card className="glassmorphism-analytics transition-all hover:shadow-[0_0_15px_rgba(255,87,51,0.2)] hover:scale-[1.02]">
                <CardHeader className="pb-2">
                  <CardDescription className="text-gray-400">Current Streak</CardDescription>
                  <CardTitle className="text-2xl text-white">17 Days</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-2">
                  <span className="text-orange-500 text-2xl animate-pulse">🔥</span>
                  <div className="text-xs text-gray-400">Best: 21 days</div>
                </CardContent>
              </Card>

              <Card className="glassmorphism-analytics transition-all hover:shadow-[0_0_15px_rgba(34,197,94,0.2)] hover:scale-[1.02]">
                <CardHeader className="pb-2">
                  <CardDescription className="text-gray-400">Total XP</CardDescription>
                  <CardTitle className="text-2xl text-white">6,850</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <div className="text-xs text-gray-400">+470 this week</div>
                </CardContent>
              </Card>

              <Card className="glassmorphism-analytics transition-all hover:shadow-[0_0_15px_rgba(234,179,8,0.2)] hover:scale-[1.02]">
                <CardHeader className="pb-2">
                  <CardDescription className="text-gray-400">Level</CardDescription>
                  <CardTitle className="text-2xl text-white">34</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-2 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full transition-all duration-1000"
                      style={{ width: "68%", animation: "progressFill 1.5s ease-out 0.5s both" }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-400 mt-2">150 XP to Level 35</div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Completion Chart */}
              <Card className="glassmorphism-analytics lg:col-span-2 transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.01]">
                <CardHeader>
                  <CardTitle className="text-lg text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Daily Habit Completion
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Completed habits vs total habits scheduled for each day this week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <BarChart data={weeklyCompletionData} height={300} gradient={{ from: "#3b82f6", to: "#8b5cf6" }} />
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card className="glassmorphism-analytics transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.01]">
                <CardHeader>
                  <CardTitle className="text-lg text-white">Habit Categories</CardTitle>
                  <CardDescription className="text-gray-400">
                    Distribution of your habits across different categories
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center items-center">
                  <div className="w-full max-w-[280px] relative">
                    <DonutChart data={categoryDistribution} size={280} innerRadius={70} />
                  </div>
                </CardContent>
              </Card>

              {/* Trends */}
              <Card className="glassmorphism-analytics lg:col-span-2 transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.01]">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <CardTitle className="text-lg text-white flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Progress Trends
                      </CardTitle>
                      <CardDescription className="text-gray-400">Track your progress over time</CardDescription>
                    </div>
                    <Tabs
                      defaultValue="streak"
                      className="w-full sm:w-[400px]"
                      value={activeTab}
                      onValueChange={setActiveTab}
                    >
                      <TabsList className="glassmorphism-tabs">
                        <TabsTrigger
                          value="streak"
                          className="data-[state=active]:glassmorphism-tab-active data-[state=active]:text-white transition-all hover:opacity-90"
                        >
                          Streak Progress
                        </TabsTrigger>
                        <TabsTrigger
                          value="xp"
                          className="data-[state=active]:glassmorphism-tab-active data-[state=active]:text-white transition-all hover:opacity-90"
                        >
                          XP Gained
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="w-full">
                    {activeTab === "streak" && (
                      <div className="space-y-2">
                        <p className="text-sm text-gray-400">Your streak consistency over the past 7 weeks</p>
                        <LineChart
                          data={streakData}
                          height={300}
                          gradient={{ from: "#f97316", to: "#ef4444" }}
                          showArea={true}
                        />
                      </div>
                    )}
                    {activeTab === "xp" && (
                      <div className="space-y-2">
                        <p className="text-sm text-gray-400">Experience points earned each week</p>
                        <BarChart data={xpData} height={300} gradient={{ from: "#a855f7", to: "#3b82f6" }} />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements Section */}
              <Card className="glassmorphism-analytics lg:col-span-1 transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.01]">
                <CardHeader>
                  <CardTitle className="text-lg text-white flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    Recent Achievements
                  </CardTitle>
                  <CardDescription className="text-gray-400">Your latest accomplishments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="glassmorphism-achievement rounded-lg p-3 flex items-center gap-3 transition-all hover:shadow-[0_0_15px_rgba(255,87,51,0.3)] hover:scale-[1.02]">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-lg">
                      🔥
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white">Streak Master</h4>
                      <p className="text-xs text-gray-400">15-day streak</p>
                      <div className="text-xs text-gray-500">2 days ago</div>
                    </div>
                  </div>

                  <div className="glassmorphism-achievement rounded-lg p-3 flex items-center gap-3 transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-[1.02]">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-lg">
                      📚
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white">Knowledge Seeker</h4>
                      <p className="text-xs text-gray-400">20 learning habits</p>
                      <div className="text-xs text-gray-500">5 days ago</div>
                    </div>
                  </div>

                  <div className="glassmorphism-achievement rounded-lg p-3 flex items-center gap-3 transition-all hover:shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:scale-[1.02]">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-lg">
                      💪
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white">Health Enthusiast</h4>
                      <p className="text-xs text-gray-400">15 health habits</p>
                      <div className="text-xs text-gray-500">1 week ago</div>
                    </div>
                  </div>

                  <div className="glassmorphism-achievement rounded-lg p-3 flex items-center gap-3 transition-all hover:shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:scale-[1.02]">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full flex items-center justify-center text-lg">
                      ⭐
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white">Level Up</h4>
                      <p className="text-xs text-gray-400">Reached Level 30</p>
                      <div className="text-xs text-gray-500">2 weeks ago</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="ai" className="mt-0">
            {/* AI Insights Section */}
            <Card className="glassmorphism-analytics transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.01]">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <Crown className="w-5 h-5 text-yellow-400" />
                  AI Insights & Recommendations
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Personalized recommendations and insights based on your habit patterns
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Insight Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="glassmorphism-badge p-4 rounded-lg border-l-4 border-green-500">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-sm font-bold">
                        ✓
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-medium text-white">Strong Learning Streak</h4>
                        <p className="text-sm text-gray-400 mt-2">
                          You've consistently completed learning habits with a 92% success rate. Consider adding
                          advanced coding challenges or a new programming language to your routine.
                        </p>
                        <div className="mt-3">
                          <Button className="glassmorphism-button text-white text-xs px-3 py-1 transition-all hover:shadow-[0_0_10px_rgba(34,197,94,0.3)] hover:scale-105">
                            Add Advanced Habit
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glassmorphism-badge p-4 rounded-lg border-l-4 border-orange-500">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-sm font-bold">
                        !
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-medium text-white">Weekend Dip Pattern</h4>
                        <p className="text-sm text-gray-400 mt-2">
                          Your completion rate drops 40% on weekends. Try scheduling easier habits or reducing the
                          number of habits for Saturday & Sunday.
                        </p>
                        <div className="mt-3">
                          <Button className="glassmorphism-button text-white text-xs px-3 py-1 transition-all hover:shadow-[0_0_10px_rgba(255,87,51,0.3)] hover:scale-105">
                            Optimize Schedule
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glassmorphism-badge p-4 rounded-lg border-l-4 border-blue-500">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-bold">
                        💡
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-medium text-white">Optimal Time Window</h4>
                        <p className="text-sm text-gray-400 mt-2">
                          Analysis shows you complete 85% more habits between 7-9 AM. Schedule your most important or
                          challenging habits during this peak performance window.
                        </p>
                        <div className="mt-3">
                          <Button className="glassmorphism-button text-white text-xs px-3 py-1 transition-all hover:shadow-[0_0_10px_rgba(59,130,246,0.3)] hover:scale-105">
                            Reschedule Habits
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glassmorphism-badge p-4 rounded-lg border-l-4 border-purple-500">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-sm font-bold">
                        🎯
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-medium text-white">Personalized Suggestion</h4>
                        <p className="text-sm text-gray-400 mt-2">
                          Based on your learning and mindfulness patterns, "Daily Journaling" shows a 92% compatibility
                          match with your current habits and schedule.
                        </p>
                        <div className="mt-3">
                          <Button className="glassmorphism-button text-white text-xs px-3 py-1 transition-all hover:shadow-[0_0_10px_rgba(147,51,234,0.3)] hover:scale-105">
                            Add Journaling
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Coaching Section */}
                <div className="mt-6 glassmorphism-badge p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    AI Coaching Recommendations
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <p className="text-sm text-gray-300">
                        <span className="text-white font-medium">Streak Protection:</span> You're 3 days away from your
                        longest streak record. Focus on your core habits (Morning Run, Code Practice) to maintain
                        momentum.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <p className="text-sm text-gray-300">
                        <span className="text-white font-medium">Habit Stacking:</span> Since you consistently complete
                        "Morning Run," try adding "5-minute meditation" immediately after to build a powerful morning
                        routine.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                      <p className="text-sm text-gray-300">
                        <span className="text-white font-medium">Challenge Suggestion:</span> You're ready for a "30-Day
                        Learning Challenge" - aim to complete all learning habits for 30 consecutive days.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4">
                  <Button className="glassmorphism-button text-white transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-105">
                    <Crown className="h-4 w-4 mr-2 text-yellow-400" />
                    Get More Insights
                  </Button>
                  <Button
                    variant="outline"
                    className="glassmorphism-button bg-transparent text-white transition-all hover:shadow-[0_0_15px_rgba(147,51,234,0.3)] hover:scale-105"
                  >
                    Schedule AI Review
                  </Button>
                  <Button
                    variant="outline"
                    className="glassmorphism-button bg-transparent text-white transition-all hover:shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:scale-105"
                  >
                    Export Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <style jsx>{`
          @keyframes progressFill {
            from {
              width: 0%;
            }
            to {
              width: var(--final-width);
            }
          }
        `}</style>
      </div>
    </div>
  )
}
