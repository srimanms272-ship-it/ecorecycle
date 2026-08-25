"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star, ExternalLink, Heart } from "lucide-react"

interface DIYProject {
  id: number
  title: string
  description: string
  materials: string[]
  difficulty: "Easy" | "Medium" | "Hard"
  time: string
  category: string
  rating: number
  likes: number
  image: string
  steps: string[]
}

const mockProjects: DIYProject[] = [
  {
    id: 1,
    title: "Plastic Bottle Planters",
    description: "Transform plastic bottles into beautiful hanging planters for herbs and small plants.",
    materials: ["Plastic bottles", "Scissors", "Paint", "Rope", "Soil"],
    difficulty: "Easy",
    time: "30 mins",
    category: "Garden",
    rating: 4.8,
    likes: 234,
    image: "/plastic-bottle-planter.jpg",
    steps: [
      "Clean the plastic bottle thoroughly",
      "Cut holes in the bottom for drainage",
      "Paint or decorate the bottle as desired",
      "Add rope for hanging",
      "Fill with soil and plant your seeds",
    ],
  },
  {
    id: 2,
    title: "Glass Jar Storage Containers",
    description: "Repurpose glass jars into stylish storage containers for your kitchen or office.",
    materials: ["Glass jars", "Labels", "Chalkboard paint", "Chalk"],
    difficulty: "Easy",
    time: "20 mins",
    category: "Organization",
    rating: 4.6,
    likes: 189,
    image: "/glass-jar-storage-containers.jpg",
    steps: [
      "Remove labels from glass jars",
      "Clean jars thoroughly",
      "Apply chalkboard paint to lids",
      "Let dry completely",
      "Label with chalk and fill with items",
    ],
  },
  {
    id: 3,
    title: "Cardboard Cat House",
    description: "Build a cozy house for your cat using cardboard boxes and creativity.",
    materials: ["Large cardboard boxes", "Tape", "Scissors", "Markers", "Blanket"],
    difficulty: "Medium",
    time: "1 hour",
    category: "Pets",
    rating: 4.9,
    likes: 456,
    image: "/cardboard-cat-house.jpg",
    steps: [
      "Cut entrance holes in the main box",
      "Tape boxes together securely",
      "Cut windows for ventilation",
      "Decorate with markers or paint",
      "Add a soft blanket inside",
    ],
  },
  {
    id: 4,
    title: "Tin Can Desk Organizer",
    description: "Create a stylish desk organizer using tin cans and decorative materials.",
    materials: ["Tin cans", "Fabric", "Glue", "Wooden base", "Sandpaper"],
    difficulty: "Medium",
    time: "45 mins",
    category: "Office",
    rating: 4.4,
    likes: 167,
    image: "/tin-can-desk-organizer.jpg",
    steps: [
      "Sand the wooden base smooth",
      "Clean tin cans and remove labels",
      "Wrap cans with fabric using glue",
      "Arrange cans on wooden base",
      "Secure cans to base with strong adhesive",
    ],
  },
  {
    id: 5,
    title: "Newspaper Gift Bags",
    description: "Make eco-friendly gift bags from old newspapers and magazines.",
    materials: ["Newspapers", "Glue", "Scissors", "Ribbon", "Hole punch"],
    difficulty: "Easy",
    time: "25 mins",
    category: "Crafts",
    rating: 4.3,
    likes: 298,
    image: "/newspaper-gift-bags.jpg",
    steps: [
      "Cut newspaper to desired bag size",
      "Fold and glue sides to form bag shape",
      "Reinforce bottom with extra paper",
      "Punch holes for ribbon handles",
      "Thread ribbon through holes and tie",
    ],
  },
  {
    id: 6,
    title: "Wine Cork Board",
    description: "Create a unique bulletin board using collected wine corks.",
    materials: ["Wine corks", "Picture frame", "Hot glue gun", "Fabric", "Pins"],
    difficulty: "Hard",
    time: "2 hours",
    category: "Home Decor",
    rating: 4.7,
    likes: 342,
    image: "/wine-cork-bulletin-board.jpg",
    steps: [
      "Remove glass and backing from picture frame",
      "Cut fabric to fit frame backing",
      "Arrange wine corks in desired pattern",
      "Hot glue corks to fabric backing",
      "Reassemble frame with cork board inside",
    ],
  },
]

export function DIYIdeas() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [likedProjects, setLikedProjects] = useState<Set<number>>(new Set())

  const categories = ["All", "Garden", "Organization", "Pets", "Office", "Crafts", "Home Decor"]

  const filteredProjects =
    selectedCategory === "All" ? mockProjects : mockProjects.filter((project) => project.category === selectedCategory)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/20 text-green-700"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-700"
      case "Hard":
        return "bg-red-500/20 text-red-700"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const toggleLike = (projectId: number) => {
    const newLiked = new Set(likedProjects)
    if (newLiked.has(projectId)) {
      newLiked.delete(projectId)
    } else {
      newLiked.add(projectId)
    }
    setLikedProjects(newLiked)
  }

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">DIY Reuse Ideas</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Creative projects to give your recyclables a second life
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory !== category ? "bg-transparent" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                  onClick={() => toggleLike(project.id)}
                >
                  <Heart
                    className={`w-4 h-4 ${likedProjects.has(project.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
                  />
                </Button>
              </div>

              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <Badge className={getDifficultyColor(project.difficulty)}>{project.difficulty}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{project.description}</p>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{project.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>{project.rating}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-sm">Materials needed:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.materials.slice(0, 3).map((material) => (
                      <Badge key={material} variant="outline" className="text-xs">
                        {material}
                      </Badge>
                    ))}
                    {project.materials.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.materials.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Heart className="w-4 h-4" />
                    <span>{project.likes + (likedProjects.has(project.id) ? 1 : 0)}</span>
                  </div>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Tutorial
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="mt-12">
          <CardContent className="p-8 text-center">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Share Your Own DIY Project</h3>
            <p className="text-muted-foreground mb-4">
              Have a creative reuse idea? Share it with the community and inspire others to reduce waste!
            </p>
            <Button size="lg">Submit Your Project</Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
