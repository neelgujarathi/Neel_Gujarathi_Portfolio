"use client"

import {
  Users,
  MessageSquare,
  Brain,
  Clock,
  Target,
  Lightbulb,
  Handshake,
  TrendingUp,
} from "lucide-react"

const softSkills = [
  {
    icon: Brain,
    title: "Problem Solving",
    description:
      "Breaking down complex problems into manageable components and finding efficient solutions through systematic analysis.",
    examples: ["DSA practice", "Debugging", "Architecture decisions"],
  },
  {
    icon: MessageSquare,
    title: "Communication",
    description:
      "Clearly articulating technical concepts to both technical and non-technical stakeholders, written and verbal.",
    examples: ["Technical writing", "Code reviews", "Documentation"],
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Working effectively in team environments, contributing to group discussions, and supporting teammates.",
    examples: ["Pair programming", "Group projects", "Open source"],
  },
  {
    icon: Clock,
    title: "Time Management",
    description:
      "Prioritizing tasks effectively, meeting deadlines, and maintaining consistent productivity across multiple projects.",
    examples: ["Daily DSA routine", "Project milestones", "Learning schedule"],
  },
  {
    icon: Target,
    title: "Attention to Detail",
    description:
      "Ensuring code quality, catching edge cases, and maintaining high standards in all deliverables.",
    examples: ["Code review", "Testing", "Documentation accuracy"],
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Staying updated with industry trends, learning new technologies, and constantly improving skills.",
    examples: ["Daily practice", "Online courses", "Tech blogs"],
  },
  {
    icon: Handshake,
    title: "Adaptability",
    description:
      "Quickly adjusting to new technologies, methodologies, and changing project requirements.",
    examples: ["New frameworks", "Different tech stacks", "Agile sprints"],
  },
  {
    icon: TrendingUp,
    title: "Growth Mindset",
    description:
      "Embracing challenges, learning from feedback, and viewing failures as opportunities for growth.",
    examples: ["Accepting feedback", "Failed attempts", "Iterative improvement"],
  },
]

export function SoftSkillsSection() {
  return (
    <section id="soft-skills" className="relative py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Soft Skills</h2>
          <p className="text-muted-foreground text-lg">
            The interpersonal skills that complement technical expertise
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {softSkills.map((skill, index) => {
            const hoverColors = [
              { border: "hover:border-cyan-500/50", shadow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]", icon: "text-cyan-400", iconBg: "bg-cyan-500/10", iconHoverBg: "group-hover:bg-cyan-500/20" },
              { border: "hover:border-green-500/50", shadow: "hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]", icon: "text-green-400", iconBg: "bg-green-500/10", iconHoverBg: "group-hover:bg-green-500/20" },
              { border: "hover:border-yellow-500/50", shadow: "hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]", icon: "text-yellow-400", iconBg: "bg-yellow-500/10", iconHoverBg: "group-hover:bg-yellow-500/20" },
              { border: "hover:border-orange-500/50", shadow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]", icon: "text-orange-400", iconBg: "bg-orange-500/10", iconHoverBg: "group-hover:bg-orange-500/20" },
              { border: "hover:border-red-500/50", shadow: "hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]", icon: "text-red-400", iconBg: "bg-red-500/10", iconHoverBg: "group-hover:bg-red-500/20" },
              { border: "hover:border-purple-500/50", shadow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]", icon: "text-purple-400", iconBg: "bg-purple-500/10", iconHoverBg: "group-hover:bg-purple-500/20" },
              { border: "hover:border-blue-500/50", shadow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]", icon: "text-blue-400", iconBg: "bg-blue-500/10", iconHoverBg: "group-hover:bg-blue-500/20" },
              { border: "hover:border-pink-500/50", shadow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]", icon: "text-pink-400", iconBg: "bg-pink-500/10", iconHoverBg: "group-hover:bg-pink-500/20" },
            ]
            const colors = hoverColors[index % hoverColors.length]
            return (
            <div
              key={index}
              className={`group bg-card border border-border rounded-xl p-6 ${colors.border} ${colors.shadow} transition-all duration-300`}
            >
              <div className={`w-12 h-12 rounded-xl ${colors.iconBg} flex items-center justify-center mb-4 ${colors.iconHoverBg} group-hover:scale-110 transition-all`}>
                <skill.icon className={`w-6 h-6 ${colors.icon}`} />
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                {skill.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {skill.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {skill.examples.map((example) => (
                  <span
                    key={example}
                    className="px-2 py-0.5 rounded-full text-xs bg-muted text-muted-foreground"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>
  )
}
