import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bold as Bottle, Wine, Cpu, FileText, Zap } from "lucide-react"

const categories = [
  {
    name: "Plastic",
    icon: Bottle,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
    items: ["Bottles", "Containers", "Bags", "Packaging"],
    instructions: [
      "Remove caps and labels when possible",
      "Rinse clean of food residue",
      "Check recycling number (1-7)",
      "Crush to save space",
    ],
  },
  {
    name: "Glass",
    icon: Wine,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    items: ["Bottles", "Jars", "Containers"],
    instructions: [
      "Remove metal caps and lids",
      "Rinse clean of contents",
      "Separate by color if required",
      "Handle carefully to avoid breakage",
    ],
  },
  {
    name: "Metal",
    icon: Zap,
    color: "text-gray-400",
    bgColor: "bg-gray-400/10",
    borderColor: "border-gray-400/20",
    items: ["Cans", "Foil", "Appliances", "Tools"],
    instructions: [
      "Clean thoroughly",
      "Remove any plastic components",
      "Crush cans to save space",
      "Large items may need special pickup",
    ],
  },
  {
    name: "Paper",
    icon: FileText,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    items: ["Newspapers", "Cardboard", "Magazines", "Office paper"],
    instructions: [
      "Keep dry and clean",
      "Remove plastic coating/tape",
      "Flatten cardboard boxes",
      "No wax-coated paper",
    ],
  },
  {
    name: "E-Waste",
    icon: Cpu,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    items: ["Phones", "Computers", "Batteries", "Electronics"],
    instructions: [
      "Take to designated e-waste center",
      "Remove personal data first",
      "Keep batteries separate",
      "Never put in regular bins",
    ],
  },
]

export function CategoryGuide() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Category-wise Sorting Guide</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Learn how to properly sort each type of recyclable material
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.name}
                className={`${category.bgColor} ${category.borderColor} border-2 hover:scale-105 transition-transform`}
              >
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-full ${category.bgColor}`}>
                      <Icon className={`w-8 h-8 ${category.color}`} />
                    </div>
                  </div>
                  <CardTitle className={`text-2xl ${category.color}`}>{category.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Common Items:</h4>
                    <div className="flex flex-wrap gap-1">
                      {category.items.map((item) => (
                        <span key={item} className="text-xs bg-muted px-2 py-1 rounded-full">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Instructions:</h4>
                    <ul className="space-y-1">
                      {category.instructions.map((instruction, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className={`w-1 h-1 rounded-full ${category.bgColor} mt-2 flex-shrink-0`} />
                          {instruction}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
