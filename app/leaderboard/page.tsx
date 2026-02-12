import Link from "next/link"
import { Trophy, Medal, Crown, Zap, ArrowUp, ArrowDown, Minus } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProfileAvatar, AnimatedProfileAvatar } from "@/components/profile-avatar"

// Sample leaderboard data
const leaderboardData = [
  {
    id: 1,
    name: "Alex Chen",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 42,
    xp: 8750,
    rank: 1,
    rankChange: 2,
    streak: 65,
    achievements: ["Streak Master", "Early Bird", "Knowledge Seeker"],
    badges: ["👑", "🔥", "📚"],
  },
  {
    id: 2,
    name: "Jordan Smith",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 38,
    xp: 7890,
    rank: 2,
    rankChange: -1,
    streak: 42,
    achievements: ["Fitness Guru", "Consistent", "Social Butterfly"],
    badges: ["💪", "🔥", "🦋"],
  },
  {
    id: 3,
    name: "Taylor Wong",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 36,
    xp: 7200,
    rank: 3,
    rankChange: 1,
    streak: 30,
    achievements: ["Knowledge Seeker", "Night Owl", "Bookworm"],
    badges: ["📚", "🦉", "📖"],
  },
  {
    id: 4,
    name: "Morgan Lee",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 35,
    xp: 6950,
    rank: 4,
    rankChange: -2,
    streak: 28,
    achievements: ["Meditation Master", "Mindful", "Zen"],
    badges: ["🧘", "✨", "☮️"],
  },
  {
    id: 5,
    name: "Pratham Gupta",
    avatar: "https://images.app.goo.gl/Z9sagAgqnAJXCA6d8",
    level: 34,
    xp: 6800,
    rank: 5,
    rankChange: 0,
    streak: 25,
    achievements: ["Tech Wizard", "Problem Solver", "Night Coder"],
    badges: ["💻", "🧠", "🌙"],
  },
  {
    id: 6,
    name: "Jamie Rivera",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 32,
    xp: 6400,
    rank: 6,
    rankChange: 3,
    streak: 22,
    achievements: ["Gym Rat", "Early Riser", "Nutrition Expert"],
    badges: ["💪", "🌅", "🥗"],
  },
  {
    id: 7,
    name: "Casey Johnson",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 30,
    xp: 6000,
    rank: 7,
    rankChange: -1,
    streak: 18,
    achievements: ["Art Enthusiast", "Daily Creator", "Inspiration"],
    badges: ["🎨", "✏️", "💡"],
  },
  {
    id: 8,
    name: "Riley Thompson",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 28,
    xp: 5600,
    rank: 8,
    rankChange: 0,
    streak: 15,
    achievements: ["Task Crusher", "Organized", "Efficient"],
    badges: ["✅", "📊", "⚡"],
  },
  {
    id: 9,
    name: "Avery Martinez",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 26,
    xp: 5200,
    rank: 9,
    rankChange: 2,
    streak: 12,
    achievements: ["Networker", "Communicator", "Friend"],
    badges: ["🦋", "💬", "👋"],
  },
  {
    id: 10,
    name: "Quinn Wilson",
    avatar: "/placeholder.svg?height=50&width=50",
    level: 24,
    xp: 4800,
    rank: 10,
    rankChange: -3,
    streak: 10,
    achievements: ["Traveler", "Adventurer", "Curious"],
    badges: ["🧭", "🌍", "❓"],
  },
]

export default function LeaderboardPage() {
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
        <Link href="/leaderboard" className="bg-white text-black px-4 py-2 rounded-lg font-medium">
          Leaderboard
        </Link>
        <Link href="/analytics" className="px-4 py-2 font-medium transition-all hover:bg-gray-800 hover:rounded-lg">
          Analytics
        </Link>
      </nav>

      {/* Main Content */}
      <div className="mt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-400" />
            <h1 className="text-2xl font-bold">Leaderboard</h1>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <Select defaultValue="weekly">
              <SelectTrigger className="glassmorphism-select text-white w-full sm:w-[180px]">
                <SelectValue placeholder="Time Frame" />
              </SelectTrigger>
              <SelectContent className="glassmorphism-select text-white">
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="all-time">All Time</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-categories">
              <SelectTrigger className="glassmorphism-select text-white w-full sm:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="glassmorphism-select text-white">
                <SelectItem value="all-categories">All Categories</SelectItem>
                <SelectItem value="learning">Learning</SelectItem>
                <SelectItem value="health">Health</SelectItem>
                <SelectItem value="mindfulness">Mindfulness</SelectItem>
                <SelectItem value="social">Social</SelectItem>
                <SelectItem value="spiritual">Spiritual</SelectItem>
                <SelectItem value="productivity">Productivity</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Top 3 Players */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
            {leaderboardData.slice(0, 3).map((user, index) => {
              const iconMap = {
                0: <Crown className="w-6 h-6 text-yellow-400" />,
                1: <Medal className="w-6 h-6 text-gray-300" />,
                2: <Medal className="w-6 h-6 text-amber-600" />,
              }

              const bgGradient = {
                0: "glassmorphism-card",
                1: "glassmorphism-card",
                2: "glassmorphism-card",
              }

              return (
                <div
                  key={user.id}
                  className="glassmorphism-card rounded-xl p-6 flex flex-col items-center text-center transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:scale-[1.02]"
                >
                  <div className="relative">
                    <div className="absolute -top-3 -right-3 bg-gray-800 rounded-full p-1">{iconMap[index]}</div>
                    {user.id === 5 ? (
                      <ProfileAvatar className="w-20 h-20 rounded-full border-4 border-gray-700" />
                    ) : (
                      <AnimatedProfileAvatar className="w-20 h-20 rounded-full border-4 border-gray-700" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold mt-3">{user.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span className="font-bold">Level {user.level}</span>
                  </div>
                  <div className="mt-1 text-sm">{user.xp.toLocaleString()} XP</div>
                  <div className="flex gap-1 mt-3">
                    {user.badges.map((badge, i) => (
                      <span key={i} className="text-xl">
                        {badge}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 w-full">
                    <div className="text-xs text-gray-400 mb-1">Next Level</div>
                    <div className="h-2 bg-gray-700 rounded-full">
                      <div
                        className="h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                        style={{ width: `${(user.xp % 1000) / 10}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Leaderboard Table */}
          <div className="">
            <div className="glassmorphism-leaderboard rounded-xl overflow-hidden">
              <div className="p-4 border-b border-gray-700">
                <h2 className="font-bold">Rankings</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-700/50">
                      <th className="py-3 px-4 text-left">Rank</th>
                      <th className="py-3 px-4 text-left">User</th>
                      <th className="py-3 px-4 text-left">Level</th>
                      <th className="py-3 px-4 text-left">XP</th>
                      <th className="py-3 px-4 text-left">Streak</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboardData.map((user) => {
                      let rankChangeIcon
                      if (user.rankChange > 0) {
                        rankChangeIcon = <ArrowUp className="w-3 h-3 text-green-500" />
                      } else if (user.rankChange < 0) {
                        rankChangeIcon = <ArrowDown className="w-3 h-3 text-red-500" />
                      } else {
                        rankChangeIcon = <Minus className="w-3 h-3 text-gray-500" />
                      }

                      return (
                        <tr key={user.id} className="border-t border-gray-700 hover:bg-gray-700/30">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              <span>{user.rank}</span>
                              {rankChangeIcon}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              {user.id === 5 ? (
                                <ProfileAvatar className="w-8 h-8 rounded-full" />
                              ) : (
                                <AnimatedProfileAvatar className="w-8 h-8 rounded-full" />
                              )}
                              <div>
                                <div className="font-medium">{user.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              <Zap className="w-3 h-3 text-yellow-400" />
                              <span>{user.level}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">{user.xp.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1">
                              <span className="text-orange-500">🔥</span>
                              <span>{user.streak} days</span>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
