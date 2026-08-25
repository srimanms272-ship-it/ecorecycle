"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Target, TrendingUp, Award, Star, Leaf } from "lucide-react"

interface UserStats {
  itemsRecycled: number
  ecoPoints: number
  level: number
  co2Saved: number
  streak: number
}

interface UserBadge {
  id: string
  name: string
  description: string
  icon: string
  earned: boolean
  progress?: number
  target?: number
}

const mockUserStats: UserStats = {
  itemsRecycled: 247,
  ecoPoints: 1850,
  level: 8,
  co2Saved: 45.2,
  streak: 12,
}

const mockBadges: UserBadge[] = [
  {
    id: "first-recycle",
    name: "First Steps",
    description: "Recycled your first item",
    icon: "🌱",
    earned: true,
  },
  {
    id: "eco-warrior",
    name: "Eco Warrior",
    description: "Recycled 100 items",
    icon: "⚔️",
    earned: true,
  },
  {
    id: "streak-master",
    name: "Streak Master",
    description: "7-day recycling streak",
    icon: "🔥",
    earned: true,
  },
  {
    id: "quiz-champion",
    name: "Quiz Champion",
    description: "Perfect score on recycling quiz",
    icon: "🧠",
    earned: true,
  },
  {
    id: "planet-saver",
    name: "Planet Saver",
    description: "Saved 50kg of CO₂",
    icon: "🌍",
    earned: false,
    progress: 45.2,
    target: 50,
  },
  {
    id: "recycling-guru",
    name: "Recycling Guru",
    description: "Recycled 500 items",
    icon: "🎯",
    earned: false,
    progress: 247,
    target: 500,
  },
]

const leaderboard = [
  { rank: 1, name: "EcoChampion2024", points: 3420, avatar: "/placeholder.svg?height=32&width=32" },
  { rank: 2, name: "GreenWarrior", points: 2890, avatar: "/placeholder.svg?height=32&width=32" },
  { rank: 3, name: "RecycleKing", points: 2650, avatar: "/placeholder.svg?height=32&width=32" },
  { rank: 4, name: "You", points: 1850, avatar: "/placeholder.svg?height=32&width=32", isCurrentUser: true },
  { rank: 5, name: "EcoFriend", points: 1720, avatar: "/placeholder.svg?height=32&width=32" },
]

export function UserProfile() {
  const [activeTab, setActiveTab] = useState<"profile" | "badges" | "leaderboard">("profile")

  const getNextLevelPoints = (level: number) => level * 250
  const getCurrentLevelProgress = (points: number, level: number) => {
    const currentLevelPoints = (level - 1) * 250
    const nextLevelPoints = level * 250
    return ((points - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100
  }

  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Your Eco Profile</h2>
          <p className="text-xl text-muted-foreground text-balance">Track your progress and earn rewards</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={activeTab === "profile" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("profile")}
              className="rounded-md"
            >
              <Star className="w-4 h-4 mr-2" />
              Profile
            </Button>
            <Button
              variant={activeTab === "badges" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("badges")}
              className="rounded-md"
            >
              <Award className="w-4 h-4 mr-2" />
              Badges
            </Button>
            <Button
              variant={activeTab === "leaderboard" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("leaderboard")}
              className="rounded-md"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Leaderboard
            </Button>
          </div>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* User Info */}
            <Card className="lg:col-span-1">
              <CardHeader className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-blue-500 rounded-full flex items-center justify-center text-white">
                  EC
                </div>
                <CardTitle>EcoChampion</CardTitle>
                <div className="flex items-center justify-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-lg font-bold">Level {mockUserStats.level}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress to Level {mockUserStats.level + 1}</span>
                    <span>
                      {mockUserStats.ecoPoints}/{getNextLevelPoints(mockUserStats.level + 1)}
                    </span>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-2">
                    <div
                      className="w-full h-2 rounded-lg bg-primary"
                      style={{ width: `${getCurrentLevelProgress(mockUserStats.ecoPoints, mockUserStats.level)}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-primary">{mockUserStats.streak}</div>
                    <div className="text-xs text-muted-foreground">Day Streak</div>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-green-500">{mockUserStats.ecoPoints}</div>
                    <div className="text-xs text-muted-foreground">Eco Points</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Your Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-blue-500/10 rounded-lg">
                    <div className="text-3xl font-bold text-blue-500 mb-2">{mockUserStats.itemsRecycled}</div>
                    <div className="text-sm text-muted-foreground">Items Recycled</div>
                    <div className="text-xs text-blue-500 mt-1">+12 this week</div>
                  </div>

                  <div className="text-center p-6 bg-green-500/10 rounded-lg">
                    <div className="text-3xl font-bold text-green-500 mb-2">{mockUserStats.co2Saved}kg</div>
                    <div className="text-sm text-muted-foreground">CO₂ Saved</div>
                    <div className="text-xs text-green-500 mt-1">+2.1kg this week</div>
                  </div>

                  <div className="text-center p-6 bg-purple-500/10 rounded-lg">
                    <div className="text-3xl font-bold text-purple-500 mb-2">15</div>
                    <div className="text-sm text-muted-foreground">Trees Saved</div>
                    <div className="text-xs text-purple-500 mt-1">Equivalent impact</div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Monthly Goals
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Recycle 50 items</span>
                        <span>32/50</span>
                      </div>
                      <div className="bg-primary/10 rounded-lg p-2">
                        <div className="w-full h-2 rounded-lg bg-primary" style={{ width: "64%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Save 10kg CO₂</span>
                        <span>7.2/10kg</span>
                      </div>
                      <div className="bg-primary/10 rounded-lg p-2">
                        <div className="w-full h-2 rounded-lg bg-primary" style={{ width: "72%" }} />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Badges Tab */}
        {activeTab === "badges" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockBadges.map((badge) => (
              <Card
                key={badge.id}
                className={`${badge.earned ? "bg-primary/5 border-primary/20" : "opacity-60"} hover:scale-105 transition-transform`}
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{badge.icon}</div>
                  <h3 className="font-semibold mb-2">{badge.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{badge.description}</p>

                  {badge.earned ? (
                    <div className="bg-primary/20 text-primary rounded-lg px-2 py-1">Earned!</div>
                  ) : badge.progress !== undefined && badge.target !== undefined ? (
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground">
                        {badge.progress}/{badge.target}
                      </div>
                      <div className="bg-primary/10 rounded-lg p-2">
                        <div
                          className="w-full h-2 rounded-lg bg-primary"
                          style={{ width: `${(badge.progress / badge.target) * 100}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="bg-muted text-muted-foreground rounded-lg px-2 py-1">Locked</div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === "leaderboard" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Community Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((user) => (
                  <div
                    key={user.rank}
                    className={`flex items-center gap-4 p-4 rounded-lg ${user.isCurrentUser ? "bg-primary/10 border border-primary/20" : "bg-muted/30"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          user.rank === 1
                            ? "bg-yellow-500 text-white"
                            : user.rank === 2
                              ? "bg-gray-400 text-white"
                              : user.rank === 3
                                ? "bg-amber-600 text-white"
                                : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {user.rank}
                      </div>
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
                        {user.name.slice(0, 2).toUpperCase()}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="font-semibold">{user.name}</div>
                      <div className="text-sm text-muted-foreground">{user.points} eco points</div>
                    </div>

                    {user.rank <= 3 && (
                      <div className="text-2xl">{user.rank === 1 ? "🥇" : user.rank === 2 ? "🥈" : "🥉"}</div>
                    )}

                    {user.isCurrentUser && (
                      <div className="bg-primary/20 text-primary rounded-lg px-2 py-1">
                        <Leaf className="w-3 h-3 mr-1" />
                        You
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Keep recycling to climb the leaderboard! Rankings update weekly.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
