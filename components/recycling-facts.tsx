"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, Leaf, Zap, Droplets, RefreshCw } from "lucide-react"

const facts = [
  {
    icon: Zap,
    fact: "Recycling 1 aluminum can saves enough energy to power a TV for 3 hours",
    category: "Energy",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
  {
    icon: Droplets,
    fact: "It takes 95% less energy to recycle aluminum than to make it from raw materials",
    category: "Efficiency",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Leaf,
    fact: "Recycling 1 ton of paper saves 17 trees, 7,000 gallons of water, and 3.3 cubic yards of landfill space",
    category: "Conservation",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: RefreshCw,
    fact: "Glass can be recycled endlessly without losing quality or purity",
    category: "Sustainability",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Lightbulb,
    fact: "Recycling plastic bottles into fleece jackets: 25 bottles = 1 jacket",
    category: "Innovation",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: Zap,
    fact: "Americans throw away 2.5 million plastic bottles every hour",
    category: "Impact",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
]

export function RecyclingFacts() {
  const [currentFact, setCurrentFact] = useState(0)

  const nextFact = () => {
    setCurrentFact((prev) => (prev + 1) % facts.length)
  }

  const fact = facts[currentFact]
  const Icon = fact.icon

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Recycling Facts & Tips</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Discover amazing facts about how recycling helps our planet
          </p>
        </div>

        <Card className={`${fact.bgColor} border-2 ${fact.color.replace("text-", "border-")}/20 mb-8`}>
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className={`p-4 rounded-full ${fact.bgColor}`}>
                <Icon className={`w-12 h-12 ${fact.color}`} />
              </div>
            </div>

            <div
              className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${fact.bgColor} ${fact.color}`}
            >
              {fact.category}
            </div>

            <p className="text-xl md:text-2xl font-medium text-balance mb-6">{fact.fact}</p>

            <Button onClick={nextFact} variant="outline" className="bg-transparent">
              <RefreshCw className="w-4 h-4 mr-2" />
              Next Fact
            </Button>
          </CardContent>
        </Card>

        {/* Fact indicators */}
        <div className="flex justify-center gap-2">
          {facts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentFact(index)}
              className={`w-2 h-2 rounded-full transition-colors ${index === currentFact ? "bg-primary" : "bg-muted"}`}
            />
          ))}
        </div>

        {/* Quick tips grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          <Card className="hover:scale-105 transition-transform">
            <CardContent className="p-6 text-center">
              <Leaf className="w-8 h-8 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Reduce First</h3>
              <p className="text-sm text-muted-foreground">
                The best way to help the environment is to reduce consumption before recycling
              </p>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transition-transform">
            <CardContent className="p-6 text-center">
              <RefreshCw className="w-8 h-8 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Clean Before Recycling</h3>
              <p className="text-sm text-muted-foreground">
                Rinse containers to remove food residue and increase recycling efficiency
              </p>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transition-transform">
            <CardContent className="p-6 text-center">
              <Lightbulb className="w-8 h-8 text-yellow-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Check Local Rules</h3>
              <p className="text-sm text-muted-foreground">
                Recycling guidelines vary by location - know your local requirements
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
