import { Card, CardContent } from "@/components/ui/card"
import { Trash2 } from "lucide-react"

const binCodes = [
  {
    color: "Blue",
    bgColor: "bg-blue-500",
    textColor: "text-blue-500",
    materials: ["Paper", "Cardboard", "Newspapers", "Magazines"],
    description: "Clean paper products only",
  },
  {
    color: "Green",
    bgColor: "bg-green-500",
    textColor: "text-green-500",
    materials: ["Glass bottles", "Glass jars", "Glass containers"],
    description: "All glass items, remove caps",
  },
  {
    color: "Yellow",
    bgColor: "bg-yellow-500",
    textColor: "text-yellow-500",
    materials: ["Plastic bottles", "Plastic containers", "Plastic packaging"],
    description: "Clean plastic items with recycling symbols",
  },
  {
    color: "Gray",
    bgColor: "bg-gray-500",
    textColor: "text-gray-500",
    materials: ["Aluminum cans", "Metal containers", "Foil"],
    description: "Clean metal items only",
  },
  {
    color: "Red",
    bgColor: "bg-red-500",
    textColor: "text-red-500",
    materials: ["Hazardous waste", "Batteries", "Chemicals"],
    description: "Special handling required",
  },
]

export function BinColorCodes() {
  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Bin Color Codes</h2>
          <p className="text-xl text-muted-foreground text-balance">Visual guide matching your local recycling rules</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {binCodes.map((bin) => (
            <Card key={bin.color} className="text-center hover:scale-105 transition-transform">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  <div className={`p-4 rounded-full ${bin.bgColor}`}>
                    <Trash2 className="w-8 h-8 text-white" />
                  </div>
                </div>

                <h3 className={`text-xl font-bold mb-2 ${bin.textColor}`}>{bin.color} Bin</h3>

                <p className="text-sm text-muted-foreground mb-4">{bin.description}</p>

                <div className="space-y-1">
                  {bin.materials.map((material) => (
                    <div key={material} className="text-xs bg-muted px-2 py-1 rounded-full">
                      {material}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-2">Local Variations</h3>
              <p className="text-muted-foreground text-sm">
                Recycling rules may vary by location. Check with your local waste management authority for specific
                guidelines in your area. Some regions may use different color codes or have additional sorting
                requirements.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
