"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Camera, Loader2 } from "lucide-react"
import { useDropzone } from "react-dropzone"

interface RecyclingResult {
  category: "plastic" | "glass" | "metal" | "paper" | "ewaste"
  confidence: number
  instructions: string
}

export function ImageUpload() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<RecyclingResult | null>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const analyzeImage = async (file: File) => {
    setIsAnalyzing(true)

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => setUploadedImage(e.target?.result as string)
    reader.readAsDataURL(file)

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock result - in real app, this would call an AI service
    const categories: RecyclingResult["category"][] = ["plastic", "glass", "metal", "paper", "ewaste"]
    const randomCategory = categories[Math.floor(Math.random() * categories.length)]

    const instructions = {
      plastic: "Remove caps and labels. Rinse clean. Place in yellow recycling bin.",
      glass: "Remove metal caps. Separate by color if required. Place in green bin.",
      metal: "Clean thoroughly. Remove any plastic components. Place in gray bin.",
      paper: "Keep dry and clean. Remove any plastic coating. Place in blue bin.",
      ewaste: "Take to designated e-waste collection center. Do not put in regular bins.",
    }

    setResult({
      category: randomCategory,
      confidence: Math.floor(Math.random() * 20) + 80,
      instructions: instructions[randomCategory],
    })

    setIsAnalyzing(false)
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      analyzeImage(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
    },
    multiple: false,
  })

  const getCategoryColor = (category: string) => {
    const colors = {
      plastic: "text-yellow-500",
      glass: "text-green-500",
      metal: "text-gray-400",
      paper: "text-blue-500",
      ewaste: "text-purple-500",
    }
    return colors[category as keyof typeof colors] || "text-primary"
  }

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">AI-Powered Item Recognition</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Upload a photo and get instant recycling guidance
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Area */}
          <Card className="border-2 border-dashed border-border hover:border-primary/50 transition-colors">
            <CardContent className="p-8">
              <div
                {...getRootProps()}
                className={`text-center cursor-pointer transition-colors ${
                  isDragActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <input {...getInputProps()} />

                {uploadedImage ? (
                  <div className="space-y-4">
                    <img
                      src={uploadedImage || "/placeholder.svg"}
                      alt="Uploaded item"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <Button variant="outline" className="w-full bg-transparent">
                      Upload Different Image
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      {isAnalyzing ? (
                        <Loader2 className="w-16 h-16 animate-spin text-primary" />
                      ) : (
                        <Upload className="w-16 h-16" />
                      )}
                    </div>
                    <div>
                      <p className="text-lg font-medium">
                        {isDragActive ? "Drop your image here" : "Drag & drop an image"}
                      </p>
                      <p className="text-sm text-muted-foreground">or click to browse files</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Analysis Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isAnalyzing ? (
                <div className="flex items-center justify-center py-8">
                  <div className="text-center space-y-4">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
                    <p className="text-muted-foreground">Analyzing your item...</p>
                  </div>
                </div>
              ) : result ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className={`text-3xl font-bold capitalize ${getCategoryColor(result.category)}`}>
                      {result.category}
                    </div>
                    <div className="text-sm text-muted-foreground">{result.confidence}% confidence</div>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Recycling Instructions:</h4>
                    <p className="text-sm text-muted-foreground">{result.instructions}</p>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => {
                      setResult(null)
                      setUploadedImage(null)
                    }}
                  >
                    Analyze Another Item
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">Upload an image to see recycling guidance</div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
