import Image from "next/image"
import Link from "next/link"
import { Trophy } from "lucide-react"

export default function Header() {
  return (
    <header className="flex justify-between items-center py-4">
      <div className="text-3xl font-bold tracking-wider">HABIT AI</div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center overflow-hidden">
            <Image
              src="/placeholder.svg?height=40&width=40"
              width={40}
              height={40}
              alt="Profile"
              className="rounded-full object-cover"
            />
          </div>
          <div>
            <div className="text-sm font-medium">Kartik Chaudhary</div>
            <div className="text-xs text-gray-400">kartik28chaudhary@gmail.com</div>
          </div>
        </div>
        <Link href="/leaderboard" className="bg-gray-800 p-2 rounded-full">
          <Trophy className="w-5 h-5 text-yellow-400" />
        </Link>
      </div>
    </header>
  )
}
