"use client"

import { BarChart3, Code2, Zap, Monitor } from "lucide-react"

const learningItems = [
  {
    title: "Daily DSA Practice",
    description: "Solving problems consistently to build strong algorithmic thinking",
    icon: BarChart3,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
  },
  {
    title: "C++ Fundamentals Project",
    description: "Building a project to solidify core C++ concepts and memory management",
    icon: Code2,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
  },
  {
    title: "RESTAPI Backend System",
    description: "Developing a complete backend using RESTAPI with proper architecture",
    icon: Zap,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
  },
  {
    title: "Backend Design Concepts",
    description: "Learning patterns like clean architecture, SOLID principles, and API design",
    icon: Monitor,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
  },
]

export function LearningSection() {
  return (
    <section id="learning" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What I&apos;m Currently Working On
            </h2>
            
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              I believe in continuous improvement. Here&apos;s what I&apos;m focused on
              right now to become a better engineer.
            </p>

            <div className="space-y-4">
              {learningItems.map((item, index) => {
                const hoverColors = [
                  { border: "hover:border-cyan-500/50", shadow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]" },
                  { border: "hover:border-green-500/50", shadow: "hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]" },
                  { border: "hover:border-yellow-500/50", shadow: "hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]" },
                  { border: "hover:border-purple-500/50", shadow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]" },
                ]
                const colors = hoverColors[index % hoverColors.length]
                return (
                <div
                  key={item.title}
                  className={`p-5 rounded-xl bg-card border border-border ${colors.border} ${colors.shadow} transition-all duration-300 group`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${item.bgColor} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1 text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              )})}
            </div>
          </div>

          {/* Right Content - Quote Card */}
          <div className="lg:sticky lg:top-24">
            <div className="p-8 rounded-xl bg-card border-t-4 border-t-green-500 border border-border">
              <blockquote className="text-xl md:text-2xl italic text-muted-foreground leading-relaxed mb-6">
                &quot;The best engineers I know aren&apos;t the ones who know everything
                — they&apos;re the ones who{" "}
                <span className="text-primary font-medium not-italic">
                  never stop learning
                </span>{" "}
                and aren&apos;t afraid to say &apos;I don&apos;t know, but I&apos;ll figure
                it out.&apos;&quot;
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">N</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">My Philosophy</p>
                  <p className="text-sm text-muted-foreground">
                    Growth over perfection
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
