"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Bell, Truck, AlertCircle } from "lucide-react"

interface CollectionDay {
  type: string
  day: string
  time: string
  color: string
  icon: string
  nextCollection: string
  notes?: string
}

const mockSchedule: CollectionDay[] = [
  {
    type: "Regular Recycling",
    day: "Tuesday",
    time: "7:00 AM - 12:00 PM",
    color: "bg-blue-500/20 text-blue-700",
    icon: "♻️",
    nextCollection: "Dec 31, 2024",
    notes: "Paper, plastic, glass, metal",
  },
  {
    type: "Organic Waste",
    day: "Wednesday",
    time: "7:00 AM - 12:00 PM",
    color: "bg-green-500/20 text-green-700",
    icon: "🌱",
    nextCollection: "Jan 1, 2025",
    notes: "Food scraps, yard waste",
  },
  {
    type: "Bulk Items",
    day: "First Monday",
    time: "7:00 AM - 3:00 PM",
    color: "bg-purple-500/20 text-purple-700",
    icon: "📦",
    nextCollection: "Jan 6, 2025",
    notes: "Furniture, appliances (call ahead)",
  },
  {
    type: "Hazardous Waste",
    day: "Third Saturday",
    time: "9:00 AM - 2:00 PM",
    color: "bg-red-500/20 text-red-700",
    icon: "⚠️",
    nextCollection: "Jan 18, 2025",
    notes: "Batteries, paint, chemicals",
  },
]

export function CollectionSchedule() {
  const [address, setAddress] = useState("")
  const [schedule, setSchedule] = useState<CollectionDay[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const searchSchedule = async () => {
    if (!address.trim()) return

    setIsLoading(true)
    setHasSearched(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setSchedule(mockSchedule)
    setIsLoading(false)
  }

  const getDaysUntilNext = (nextDate: string) => {
    const next = new Date(nextDate)
    const today = new Date()
    const diffTime = next.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Collection Schedule</h2>
          <p className="text-xl text-muted-foreground text-balance">Get pickup schedules and alerts for your area</p>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Enter your address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="pl-10"
                  onKeyPress={(e) => e.key === "Enter" && searchSchedule()}
                />
              </div>
              <Button onClick={searchSchedule} disabled={isLoading || !address.trim()}>
                {isLoading ? (
                  <>
                    <Calendar className="w-4 h-4 mr-2 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    <Calendar className="w-4 h-4 mr-2" />
                    Get Schedule
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        {hasSearched && (
          <div className="space-y-6">
            {schedule.length > 0 ? (
              <>
                <div className="text-center">
                  <h3 className="text-2xl font-semibold mb-2">Collection Schedule for Your Area</h3>
                  <p className="text-muted-foreground">Set up alerts to never miss a pickup day</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {schedule.map((item, index) => {
                    const daysUntil = getDaysUntilNext(item.nextCollection)
                    const isUpcoming = daysUntil <= 2 && daysUntil >= 0

                    return (
                      <Card
                        key={index}
                        className={`${isUpcoming ? "ring-2 ring-primary/50 bg-primary/5" : ""} hover:shadow-lg transition-all`}
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{item.icon}</span>
                              <div>
                                <CardTitle className="text-lg">{item.type}</CardTitle>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Calendar className="w-4 h-4" />
                                  {item.day} • {item.time}
                                </div>
                              </div>
                            </div>
                            {isUpcoming && (
                              <Badge variant="secondary" className="bg-primary/20 text-primary">
                                <Bell className="w-3 h-3 mr-1" />
                                Soon
                              </Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-sm text-muted-foreground">Next Collection:</div>
                              <div className="font-semibold">{item.nextCollection}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-muted-foreground">Days Until:</div>
                              <div className={`font-bold ${daysUntil <= 1 ? "text-primary" : ""}`}>
                                {daysUntil === 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `${daysUntil} days`}
                              </div>
                            </div>
                          </div>

                          {item.notes && (
                            <div className={`p-3 rounded-lg ${item.color}`}>
                              <div className="text-sm font-medium">{item.notes}</div>
                            </div>
                          )}

                          <Button variant="outline" size="sm" className="w-full bg-transparent">
                            <Bell className="w-4 h-4 mr-2" />
                            Set Reminder
                          </Button>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                {/* Quick Tips */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="w-5 h-5" />
                      Collection Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span>Put bins out by 7:00 AM on collection day</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span>Don't overfill containers - lids should close properly</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span>Clean containers before putting them out</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span>Check for service delays during holidays</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              !isLoading && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No schedule found</h3>
                    <p className="text-muted-foreground">
                      We couldn't find collection information for this address. Contact your local waste management
                      provider for specific pickup schedules.
                    </p>
                  </CardContent>
                </Card>
              )
            )}
          </div>
        )}
      </div>
    </section>
  )
}
