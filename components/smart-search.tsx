"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search, ArrowRight } from "lucide-react"

interface SearchResult {
  item: string
  category: string
  bin: string
  color: string
  instructions: string
}

const recyclingData: SearchResult[] = [
  {
    item: "milk carton",
    category: "paper",
    bin: "Blue Bin",
    color: "text-blue-500",
    instructions: "Rinse clean, remove plastic cap",
  },
  {
    item: "plastic bottle",
    category: "plastic",
    bin: "Yellow Bin",
    color: "text-yellow-500",
    instructions: "Remove cap and label, rinse clean",
  },
  {
    item: "glass jar",
    category: "glass",
    bin: "Green Bin",
    color: "text-green-500",
    instructions: "Remove metal lid, rinse clean",
  },
  {
    item: "aluminum can",
    category: "metal",
    bin: "Gray Bin",
    color: "text-gray-400",
    instructions: "Rinse clean, crush if desired",
  },
  {
    item: "smartphone",
    category: "ewaste",
    bin: "E-waste Center",
    color: "text-purple-500",
    instructions: "Take to designated e-waste facility",
  },
  {
    item: "newspaper",
    category: "paper",
    bin: "Blue Bin",
    color: "text-blue-500",
    instructions: "Keep dry, remove any plastic wrapping",
  },
  {
    item: "yogurt container",
    category: "plastic",
    bin: "Yellow Bin",
    color: "text-yellow-500",
    instructions: "Rinse thoroughly, check recycling number",
  },
]

export function SmartSearch() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [showResults, setShowResults] = useState(false)

  const handleSearch = () => {
    if (!query.trim()) return

    const filtered = recyclingData.filter(
      (item) =>
        item.item.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()),
    )

    setResults(filtered)
    setShowResults(true)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Smart Search Bar</h2>
          <p className="text-xl text-muted-foreground text-balance">Type any item to find the correct recycling bin</p>
        </div>

        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search for items like 'milk carton', 'plastic bottle'..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10 py-6 text-lg"
              />
            </div>
            <Button onClick={handleSearch} size="lg" className="px-8">
              Search
            </Button>
          </div>
        </div>

        {showResults && (
          <div className="space-y-4">
            {results.length > 0 ? (
              <>
                <h3 className="text-xl font-semibold text-center mb-6">
                  Found {results.length} result{results.length !== 1 ? "s" : ""}
                </h3>
                <div className="grid gap-4">
                  {results.map((result, index) => (
                    <Card key={index} className="hover:bg-muted/50 transition-colors">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-lg font-semibold capitalize">{result.item}</h4>
                              <span className={`text-sm font-medium ${result.color}`}>{result.category}</span>
                            </div>
                            <p className="text-muted-foreground mb-2">{result.instructions}</p>
                            <div className={`inline-flex items-center gap-2 text-sm font-medium ${result.color}`}>
                              <ArrowRight className="w-4 h-4" />
                              {result.bin}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">
                    No results found for "{query}". Try searching for common items like bottles, cans, or paper.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Popular searches */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Popular searches:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["plastic bottle", "glass jar", "aluminum can", "cardboard box", "battery"].map((item) => (
              <Button
                key={item}
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery(item)
                  const filtered = recyclingData.filter((data) => data.item.toLowerCase().includes(item.toLowerCase()))
                  setResults(filtered)
                  setShowResults(true)
                }}
                className="text-sm"
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
