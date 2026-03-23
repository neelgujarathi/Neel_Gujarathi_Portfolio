"use client"

import { Calendar, Clock, ArrowUpRight, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

const articles = [
  {
    title: "Understanding REST API Design Principles",
    excerpt:
      "A comprehensive guide to designing scalable and maintainable REST APIs with best practices for versioning, error handling, and documentation.",
    date: "March 2024",
    readTime: "8 min read",
    tags: ["API Design", "Backend", "Best Practices"],
    url: "#",
    platform: "Medium",
  },
  {
    title: "Database Indexing: When and How to Use Indexes",
    excerpt:
      "Deep dive into database indexing strategies, covering B-tree indexes, hash indexes, and composite indexes for optimal query performance.",
    date: "February 2024",
    readTime: "12 min read",
    tags: ["Database", "PostgreSQL", "Performance"],
    url: "#",
    platform: "Dev.to",
  },
  {
    title: "My Journey with Data Structures & Algorithms",
    excerpt:
      "Personal insights and strategies I used to solve 500+ LeetCode problems, including pattern recognition and time management techniques.",
    date: "January 2024",
    readTime: "6 min read",
    tags: ["DSA", "Learning", "Career"],
    url: "#",
    platform: "Hashnode",
  },
  {
    title: "Building Scalable Microservices with FastAPI",
    excerpt:
      "Step-by-step guide to building production-ready microservices using FastAPI, including service discovery, load balancing, and monitoring.",
    date: "December 2023",
    readTime: "15 min read",
    tags: ["FastAPI", "Microservices", "Python"],
    url: "#",
    platform: "Medium",
  },
  {
    title: "Understanding CUDA Parallel Programming",
    excerpt:
      "Introduction to GPU programming with CUDA, covering thread hierarchy, memory management, and optimization techniques for parallel computing.",
    date: "November 2023",
    readTime: "10 min read",
    tags: ["CUDA", "GPU", "C++"],
    url: "#",
    platform: "Dev.to",
  },
  {
    title: "System Design: Designing a URL Shortener",
    excerpt:
      "Complete system design breakdown of a URL shortener service, covering high-level architecture, database design, and scaling considerations.",
    date: "October 2023",
    readTime: "14 min read",
    tags: ["System Design", "Architecture", "Interview"],
    url: "#",
    platform: "Hashnode",
  },
]

const platformColors: Record<string, string> = {
  Medium: "bg-green-500/10 text-green-400 border-green-500/20",
  "Dev.to": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Hashnode: "bg-purple-500/10 text-purple-400 border-purple-500/20",
}

export function ArticlesSection() {
  return (
    <section id="articles" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Articles</h2>
          <p className="text-muted-foreground text-lg">
            Writing about what I learn to reinforce understanding
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {articles.map((article, index) => {
            const hoverColors = [
              "hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]",
              "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
              "hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]",
              "hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
              "hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
              "hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
            ]
            return (
            <article
              key={index}
              className={`group bg-card border border-border rounded-xl overflow-hidden ${hoverColors[index % hoverColors.length]} transition-all duration-300`}
            >
              {/* Article Header */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      platformColors[article.platform]
                    }`}
                  >
                    {article.platform}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full text-xs bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </div>
                </div>
              </div>
            </article>
          )})}
        </div>
      </div>
    </section>
  )
}
