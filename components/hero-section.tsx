import { Button } from "@/components/ui/button"
import { ArrowDown, Recycle, Leaf } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background texture overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card opacity-90" />

      {/* Hero content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Recycle className="w-12 h-12 text-primary" />
          <h1 className="text-6xl md:text-8xl font-bold text-balance">EcoRecycle</h1>
        </div>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
          Turn your waste into environmental impact. Smart recycling guidance powered by AI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button size="lg" className="text-lg px-8 py-6">
            Start Recycling
            <ArrowDown className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
            Learn More
            <Leaf className="ml-2 w-5 h-5" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">50M+</div>
            <div className="text-muted-foreground">Items Classified</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-accent">95%</div>
            <div className="text-muted-foreground">Accuracy Rate</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">2.3M</div>
            <div className="text-muted-foreground">CO₂ Tons Saved</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  )
}
