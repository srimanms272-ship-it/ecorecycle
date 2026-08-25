"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageSquare, ThumbsUp, Share2, Plus, Search, TrendingUp, Users } from "lucide-react"

interface ForumPost {
  id: number
  title: string
  content: string
  author: string
  avatar: string
  timestamp: string
  category: string
  likes: number
  replies: number
  tags: string[]
  isLiked?: boolean
}

const mockPosts: ForumPost[] = [
  {
    id: 1,
    title: "Amazing upcycling project with old t-shirts!",
    content:
      "Just finished turning my old t-shirts into reusable shopping bags. The process was so simple and the results are fantastic! Anyone else tried this?",
    author: "EcoMaker",
    avatar: "/placeholder.svg?height=40&width=40",
    timestamp: "2 hours ago",
    category: "DIY Projects",
    likes: 24,
    replies: 8,
    tags: ["upcycling", "textiles", "shopping-bags"],
  },
  {
    id: 2,
    title: "Question about recycling pizza boxes",
    content:
      "I've heard conflicting information about whether pizza boxes can be recycled. Some say yes, others say the grease makes them non-recyclable. What's the real answer?",
    author: "RecycleNewbie",
    avatar: "/placeholder.svg?height=40&width=40",
    timestamp: "4 hours ago",
    category: "Questions",
    likes: 15,
    replies: 12,
    tags: ["paper", "food-waste", "guidelines"],
  },
  {
    id: 3,
    title: "My neighborhood's recycling success story",
    content:
      "Our community started a recycling challenge 6 months ago. We've increased our recycling rate by 40%! Here's what worked for us...",
    author: "CommunityLeader",
    avatar: "/placeholder.svg?height=40&width=40",
    timestamp: "1 day ago",
    category: "Success Stories",
    likes: 67,
    replies: 23,
    tags: ["community", "success", "tips"],
  },
  {
    id: 4,
    title: "Plastic bottle greenhouse project update",
    content:
      "Week 3 of building my greenhouse from plastic bottles. The plants are thriving! Sharing some photos and lessons learned so far.",
    author: "GreenThumb",
    avatar: "/placeholder.svg?height=40&width=40",
    timestamp: "2 days ago",
    category: "DIY Projects",
    likes: 89,
    replies: 31,
    tags: ["greenhouse", "plastic-bottles", "gardening"],
  },
  {
    id: 5,
    title: "Best apps for finding recycling centers?",
    content:
      "Moving to a new city and looking for good apps or websites to find local recycling centers. Any recommendations?",
    author: "NewInTown",
    avatar: "/placeholder.svg?height=40&width=40",
    timestamp: "3 days ago",
    category: "Resources",
    likes: 12,
    replies: 7,
    tags: ["apps", "recycling-centers", "resources"],
  },
]

export function CommunityForum() {
  const [posts, setPosts] = useState(mockPosts)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [showNewPost, setShowNewPost] = useState(false)
  const [newPost, setNewPost] = useState({ title: "", content: "", category: "Questions" })

  const categories = ["All", "DIY Projects", "Questions", "Success Stories", "Resources", "Tips & Tricks"]

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const toggleLike = (postId: number) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
          : post,
      ),
    )
  }

  const handleSubmitPost = () => {
    if (newPost.title.trim() && newPost.content.trim()) {
      const post: ForumPost = {
        id: posts.length + 1,
        title: newPost.title,
        content: newPost.content,
        author: "You",
        avatar: "/placeholder.svg?height=40&width=40",
        timestamp: "Just now",
        category: newPost.category,
        likes: 0,
        replies: 0,
        tags: [],
        isLiked: false,
      }
      setPosts([post, ...posts])
      setNewPost({ title: "", content: "", category: "Questions" })
      setShowNewPost(false)
    }
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      "DIY Projects": "bg-blue-500/20 text-blue-700",
      Questions: "bg-yellow-500/20 text-yellow-700",
      "Success Stories": "bg-green-500/20 text-green-700",
      Resources: "bg-purple-500/20 text-purple-700",
      "Tips & Tricks": "bg-orange-500/20 text-orange-700",
    }
    return colors[category as keyof typeof colors] || "bg-muted text-muted-foreground"
  }

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Community Forum</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Share ideas, ask questions, and connect with fellow eco-warriors
          </p>
        </div>

        {/* Forum Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">2,847</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <MessageSquare className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">1,234</div>
              <div className="text-sm text-muted-foreground">Total Posts</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">89</div>
              <div className="text-sm text-muted-foreground">Posts This Week</div>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search posts, tags, or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={() => setShowNewPost(!showNewPost)}>
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Button>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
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

        {/* New Post Form */}
        {showNewPost && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Create New Post</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <Input
                    placeholder="Post title..."
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  />
                </div>
                <select
                  className="px-3 py-2 border border-input rounded-md bg-background"
                  value={newPost.category}
                  onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                >
                  {categories.slice(1).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <Textarea
                placeholder="Share your thoughts, questions, or ideas..."
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                rows={4}
              />
              <div className="flex gap-2">
                <Button onClick={handleSubmitPost}>Post</Button>
                <Button variant="outline" onClick={() => setShowNewPost(false)} className="bg-transparent">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Posts */}
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <Avatar className="w-10 h-10 flex-shrink-0">
                    <AvatarImage src={post.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{post.author.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{post.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{post.timestamp}</span>
                        </div>
                      </div>
                      <Badge className={getCategoryColor(post.category)}>{post.category}</Badge>
                    </div>

                    <p className="text-muted-foreground">{post.content}</p>

                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-4 pt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleLike(post.id)}
                        className={`gap-2 ${post.isLiked ? "text-red-500" : "text-muted-foreground"}`}
                      >
                        <ThumbsUp className={`w-4 h-4 ${post.isLiked ? "fill-current" : ""}`} />
                        {post.likes}
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                        <MessageSquare className="w-4 h-4" />
                        {post.replies}
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No posts found</h3>
              <p className="text-muted-foreground">
                {searchQuery ? `No posts match "${searchQuery}"` : `No posts in ${selectedCategory} category`}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
