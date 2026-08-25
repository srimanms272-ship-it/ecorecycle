"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, Phone, Clock, Search } from "lucide-react"

interface RecyclingCenter {
  id: number
  name: string
  address: string
  distance: string
  phone: string
  hours: string
  accepts: string[]
  specialServices: string[]
}

const mockCenters: RecyclingCenter[] = [
  {
    id: 1,
    name: "GreenTech Recycling Center",
    address: "123 Eco Street, Green Valley, CA 90210",
    distance: "0.8 miles",
    phone: "(555) 123-4567",
    hours: "Mon-Sat: 8AM-6PM, Sun: 10AM-4PM",
    accepts: ["Plastic", "Glass", "Metal", "Paper", "E-waste"],
    specialServices: ["Battery Collection", "Hazardous Waste", "Bulk Items"],
  },
  {
    id: 2,
    name: "EcoWaste Solutions",
    address: "456 Recycle Road, Sustainability City, CA 90211",
    distance: "1.2 miles",
    phone: "(555) 234-5678",
    hours: "Mon-Fri: 7AM-7PM, Sat: 9AM-5PM",
    accepts: ["Plastic", "Glass", "Metal", "Paper"],
    specialServices: ["Document Shredding", "Textile Recycling"],
  },
  {
    id: 3,
    name: "Metro E-Waste Hub",
    address: "789 Digital Drive, Tech Town, CA 90212",
    distance: "2.1 miles",
    phone: "(555) 345-6789",
    hours: "Tue-Sat: 10AM-6PM",
    accepts: ["E-waste", "Batteries"],
    specialServices: ["Data Destruction", "Refurbishment Program", "Corporate Pickup"],
  },
  {
    id: 4,
    name: "Community Recycling Drop-off",
    address: "321 Community Center Blvd, Hometown, CA 90213",
    distance: "2.8 miles",
    phone: "(555) 456-7890",
    hours: "Daily: 6AM-10PM (Unstaffed)",
    accepts: ["Plastic", "Glass", "Metal", "Paper"],
    specialServices: ["24/7 Access", "Donation Bins"],
  },
]

export function RecyclingCentersMap() {
  const [zipCode, setZipCode] = useState("")
  const [centers, setCenters] = useState<RecyclingCenter[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const searchCenters = async () => {
    if (!zipCode.trim()) return

    setIsLoading(true)
    setHasSearched(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setCenters(mockCenters)
    setIsLoading(false)
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      Plastic: "bg-yellow-500/20 text-yellow-700",
      Glass: "bg-green-500/20 text-green-700",
      Metal: "bg-gray-500/20 text-gray-700",
      Paper: "bg-blue-500/20 text-blue-700",
      "E-waste": "bg-purple-500/20 text-purple-700",
      Batteries: "bg-red-500/20 text-red-700",
    }
    return colors[category as keyof typeof colors] || "bg-muted text-muted-foreground"
  }

  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Nearby Recycling Centers</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Find recycling centers and drop-off locations in your area
          </p>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Enter your ZIP code"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="pl-10"
                  onKeyPress={(e) => e.key === "Enter" && searchCenters()}
                />
              </div>
              <Button onClick={searchCenters} disabled={isLoading || !zipCode.trim()}>
                {isLoading ? (
                  <>
                    <Search className="w-4 h-4 mr-2 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Find Centers
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        {hasSearched && (
          <div className="space-y-6">
            {centers.length > 0 ? (
              <>
                <div className="text-center">
                  <h3 className="text-2xl font-semibold mb-2">Found {centers.length} centers near you</h3>
                  <p className="text-muted-foreground">Sorted by distance</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  {centers.map((center) => (
                    <Card key={center.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-xl">{center.name}</CardTitle>
                            <div className="flex items-center gap-2 text-muted-foreground mt-1">
                              <Navigation className="w-4 h-4" />
                              <span className="text-sm font-medium text-primary">{center.distance}</span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{center.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{center.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{center.hours}</span>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Accepts:</h4>
                          <div className="flex flex-wrap gap-1">
                            {center.accepts.map((item) => (
                              <Badge key={item} variant="secondary" className={getCategoryColor(item)}>
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {center.specialServices.length > 0 && (
                          <div>
                            <h4 className="font-semibold mb-2">Special Services:</h4>
                            <div className="flex flex-wrap gap-1">
                              {center.specialServices.map((service) => (
                                <Badge key={service} variant="outline" className="text-xs">
                                  {service}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex gap-2 pt-2">
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                            <Navigation className="w-4 h-4 mr-2" />
                            Get Directions
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                            <Phone className="w-4 h-4 mr-2" />
                            Call
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              !isLoading && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No centers found</h3>
                    <p className="text-muted-foreground">
                      We couldn't find any recycling centers near ZIP code "{zipCode}". Try a different location or
                      check with your local waste management authority.
                    </p>
                  </CardContent>
                </Card>
              )
            )}
          </div>
        )}

        {/* Info Card */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">Tips for visiting recycling centers:</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Call ahead to confirm hours and accepted materials</li>
              <li>• Clean all items before bringing them in</li>
              <li>• Separate materials by type for faster processing</li>
              <li>• Bring ID for some e-waste and hazardous material drop-offs</li>
              <li>• Check if there are any fees for certain items</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
