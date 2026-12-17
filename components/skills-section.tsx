"use client"

import { Code2, Server, Database, Wrench, Brain, Cpu } from "lucide-react"

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
    skills: ["C++", "Python", "Java 21", "JavaScript", "TypeScript", "HTML & CSS", "React", "TanStack Query"],
  },
  {
    title: "Backend",
    icon: Server,
    color: "text-green-400",
    bgColor: "bg-green-400/10",
    skills: ["Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "REST API", "Node.js", "Express", "FastAPI", "PHP", "WebSocket", "WebRTC"],
  },
  {
    title: "Generative AI",
    icon: Brain,
    color: "text-pink-400",
    bgColor: "bg-pink-400/10",
    skills: ["Multi-modal LLM Integration", "Large Language Models", "Retrieval-Augmented Generation (RAG)", "LangChain", "Hugging Face", "API Integration", "Transformers", "Generative AI Pipelines", "PyTorch", "TensorFlow", "Prompt Engineering"],
  },
  {
    title: "Databases",
    icon: Database,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    skills: ["MongoDB", "MySQL", "Firebase DB", "PostgreSQL", "Supabase", "SQLite", "VectorDB"],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
    skills: ["Git", "Redis","Apache Kafka", "VS Code", "Postman", "Linux", "Firebase", "Render", "Bootstrap & Material UI", "Vercel", "Swagger"],
  },
  {
    title: "Core Concepts",
    icon: Cpu,
    color: "text-red-400",
    bgColor: "bg-red-400/10",
    skills: ["DSA", "Object-Oriented Programming", "Operating System", "Computer Networks", "API Design", "DB Fundamentals", "System Design Basics"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Tools</h2>
          <p className="text-muted-foreground text-lg">
            Grouped by how I think, not by buzzwords
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const hoverColors: Record<string, string> = {
              "Languages": "hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
              "Backend": "hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]",
              "Generative AI": "hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]",
              "Databases": "hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
              "Tools": "hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
              "Core Concepts": "hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]",
            }
            return (
              <div
                key={category.title}
                className={`p-8 rounded-2xl bg-card border border-border ${hoverColors[category.title]} transition-all duration-300 group`}
              >
                <div
                  className={`w-14 h-14 rounded-xl ${category.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <category.icon className={`w-7 h-7 ${category.color}`} />
                </div>

                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  {category.title}
                </h3>

                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-muted-foreground text-lg leading-relaxed hover:text-foreground transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}