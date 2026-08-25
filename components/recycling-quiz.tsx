"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, RotateCcw, Trophy } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  category: string
}

const questions: Question[] = [
  {
    id: 1,
    question: "Which bin should you put a clean glass jar in?",
    options: ["Blue bin", "Green bin", "Yellow bin", "Gray bin"],
    correctAnswer: 1,
    explanation: "Glass items go in the green bin after removing metal lids and rinsing clean.",
    category: "Sorting",
  },
  {
    id: 2,
    question: "What should you do before recycling a plastic bottle?",
    options: ["Leave the cap on", "Remove cap and rinse", "Crush it completely", "Add more liquid"],
    correctAnswer: 1,
    explanation: "Remove caps and labels when possible, then rinse clean to remove food residue.",
    category: "Preparation",
  },
  {
    id: 3,
    question: "How many times can aluminum be recycled?",
    options: ["Once", "5 times", "10 times", "Infinitely"],
    correctAnswer: 3,
    explanation: "Aluminum can be recycled infinitely without losing its properties or quality.",
    category: "Facts",
  },
  {
    id: 4,
    question: "Where should old smartphones go?",
    options: ["Regular trash", "Blue bin", "E-waste center", "Compost"],
    correctAnswer: 2,
    explanation: "Electronic devices contain hazardous materials and should go to designated e-waste facilities.",
    category: "E-waste",
  },
  {
    id: 5,
    question: "What type of paper CANNOT be recycled?",
    options: ["Newspaper", "Wax-coated paper", "Office paper", "Cardboard"],
    correctAnswer: 1,
    explanation: "Wax-coated paper cannot be recycled through normal paper recycling processes.",
    category: "Paper",
  },
]

export function RecyclingQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [quizCompleted, setQuizCompleted] = useState(false)

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    const isCorrect = selectedAnswer === questions[currentQuestion].correctAnswer
    const newAnswers = [...answers, isCorrect]
    setAnswers(newAnswers)

    if (isCorrect) {
      setScore(score + 1)
    }

    setShowResult(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizCompleted(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnswers([])
    setQuizCompleted(false)
  }

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100
    if (percentage >= 80) return "Excellent! You're a recycling expert!"
    if (percentage >= 60) return "Good job! You know your recycling basics."
    if (percentage >= 40) return "Not bad! Keep learning about recycling."
    return "Keep practicing! Every bit of knowledge helps the planet."
  }

  const question = questions[currentQuestion]

  if (quizCompleted) {
    return (
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <Trophy className="w-16 h-16 text-yellow-500" />
              </div>
              <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-6xl font-bold text-primary">
                {score}/{questions.length}
              </div>
              <p className="text-xl text-muted-foreground">{getScoreMessage()}</p>

              <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
                {answers.map((correct, index) => (
                  <div
                    key={index}
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      correct ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {correct ? (
                      <CheckCircle className="w-4 h-4 text-white" />
                    ) : (
                      <XCircle className="w-4 h-4 text-white" />
                    )}
                  </div>
                ))}
              </div>

              <Button onClick={resetQuiz} size="lg" className="w-full">
                <RotateCcw className="w-4 h-4 mr-2" />
                Take Quiz Again
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4 text-balance">Recycling Quiz</h2>
          <p className="text-xl text-muted-foreground text-balance">Test your recycling knowledge and earn points!</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <Badge variant="outline">{question.category}</Badge>
              <div className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </div>
            </div>
            <CardTitle className="text-xl text-balance">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              {question.options.map((option, index) => {
                let buttonClass = "w-full text-left justify-start h-auto p-4 bg-transparent"

                if (showResult) {
                  if (index === question.correctAnswer) {
                    buttonClass += " bg-green-500/20 border-green-500 text-green-700"
                  } else if (index === selectedAnswer && index !== question.correctAnswer) {
                    buttonClass += " bg-red-500/20 border-red-500 text-red-700"
                  }
                } else if (selectedAnswer === index) {
                  buttonClass += " bg-primary/20 border-primary"
                }

                return (
                  <Button
                    key={index}
                    variant="outline"
                    className={buttonClass}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                  >
                    <span className="mr-3 font-bold">{String.fromCharCode(65 + index)}.</span>
                    {option}
                    {showResult && index === question.correctAnswer && (
                      <CheckCircle className="w-5 h-5 ml-auto text-green-500" />
                    )}
                    {showResult && index === selectedAnswer && index !== question.correctAnswer && (
                      <XCircle className="w-5 h-5 ml-auto text-red-500" />
                    )}
                  </Button>
                )
              })}
            </div>

            {showResult && (
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">{question.explanation}</p>
              </div>
            )}

            <div className="flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                Score: {score}/{currentQuestion + (showResult ? 1 : 0)}
              </div>
              {!showResult ? (
                <Button onClick={handleSubmitAnswer} disabled={selectedAnswer === null}>
                  Submit Answer
                </Button>
              ) : (
                <Button onClick={handleNextQuestion}>
                  {currentQuestion < questions.length - 1 ? "Next Question" : "Finish Quiz"}
                </Button>
              )}
            </div>

            {/* Progress bar */}
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + (showResult ? 1 : 0)) / questions.length) * 100}%`,
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
