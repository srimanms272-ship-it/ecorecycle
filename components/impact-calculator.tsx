"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Leaf, Zap, Droplets, TreePine } from "lucide-react"

interface ImpactData {
  co2Saved: number
  energySaved: number
  waterSaved: number
  treesSaved: number
}

const impactFactors = {
  plastic: { co2: 2.0, energy: 5.8, water: 0.5, trees: 0 },
  glass: { co2: 0.3, energy: 0.4, water: 0.2, trees: 0 },
  metal: { co2: 9.0, energy: 14.0, water: 1.0, trees: 0 },
  paper: { co2: 3.3, energy: 4.0, water: 7.0, trees: 0.017 },
}

export function ImpactCalculator() {
  const [items, setItems] = useState({
    plastic: 0,
    glass: 0,
    metal: 0,
    paper: 0,
  })
  const [impact, setImpact] = useState<ImpactData | null>(null)

  const calculateImpact = () => {
    let totalCO2 = 0
    let totalEnergy = 0
    let totalWater = 0
    let totalTrees = 0

    Object.entries(items).forEach(([material, count]) => {
      const factors = impactFactors[material as keyof typeof impactFactors]
      totalCO2 += count * factors.co2
      totalEnergy += count * factors.energy
      totalWater += count * factors.water
      totalTrees += count * factors.trees
    })

    setImpact({
      co2Saved: totalCO2,
      energySaved: totalEnergy,
      waterSaved: totalWater,
      treesSaved: totalTrees,
    })
  }

  const updateItem = (material: string, value: string) => {
    const numValue = Math.max(0, Number.parseInt(value) || 0)
    setItems((prev) => ({ ...prev, [material]: numValue }))
  }

  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Impact Calculator</h2>
          <p className="text-xl text-muted-foreground text-balance">See how much you help the planet by recycling</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle>Items Recycled This Month</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="plastic">Plastic Items</Label>
                  <Input
                    id="plastic"
                    type="number"
                    min="0"
                    value={items.plastic || ""}
                    onChange={(e) => updateItem("plastic", e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="glass">Glass Items</Label>
                  <Input
                    id="glass"
                    type="number"
                    min="0"
                    value={items.glass || ""}
                    onChange={(e) => updateItem("glass", e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="metal">Metal Items</Label>
                  <Input
                    id="metal"
                    type="number"
                    min="0"
                    value={items.metal || ""}
                    onChange={(e) => updateItem("metal", e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paper">Paper Items</Label>
                  <Input
                    id="paper"
                    type="number"
                    min="0"
                    value={items.paper || ""}
                    onChange={(e) => updateItem("paper", e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>

              <Button onClick={calculateImpact} className="w-full" size="lg">
                Calculate My Impact
              </Button>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle>Your Environmental Impact</CardTitle>
            </CardHeader>
            <CardContent>
              {impact ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-500/10 rounded-lg">
                      <Leaf className="w-8 h-8 text-green-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-green-500">{impact.co2Saved.toFixed(1)}</div>
                      <div className="text-sm text-muted-foreground">kg CO₂ Saved</div>
                    </div>

                    <div className="text-center p-4 bg-yellow-500/10 rounded-lg">
                      <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-yellow-500">{impact.energySaved.toFixed(1)}</div>
                      <div className="text-sm text-muted-foreground">kWh Energy Saved</div>
                    </div>

                    <div className="text-center p-4 bg-blue-500/10 rounded-lg">
                      <Droplets className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-blue-500">{impact.waterSaved.toFixed(1)}</div>
                      <div className="text-sm text-muted-foreground">Gallons Water Saved</div>
                    </div>

                    <div className="text-center p-4 bg-purple-500/10 rounded-lg">
                      <TreePine className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-purple-500">{impact.treesSaved.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">Trees Saved</div>
                    </div>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Great job!</h4>
                    <p className="text-sm text-muted-foreground">
                      Your recycling efforts this month have made a real difference. Keep up the excellent work in
                      protecting our environment!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Enter the number of items you've recycled to see your environmental impact
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
