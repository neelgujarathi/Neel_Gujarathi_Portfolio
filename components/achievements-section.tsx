"use client"

import { Trophy, Medal, Star, Award, Target, Zap } from "lucide-react"

const achievements = [
  {
    icon: Trophy,
    title: "Best Web Designer Award – Industrial Training",
    description: "Awarded Best Web Designer during industrial training.",
    details: "Recognized for creating responsive, user-friendly web interfaces using HTML, CSS, Bootstrap, and JavaScript.",
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/10",
    borderColor: "border-yellow-400/20",
  },
  {
    icon: Medal,
    title: "Second Topper - Diploma Computer Engineering",
    description: "Secured 2nd rank in Diploma Computer Engineering.",
    details: "Achieved second position in the department through consistent academic performance and strong technical understanding.",
    color: "text-orange-400",
    bgColor: "bg-orange-400/10",
    borderColor: "border-orange-400/20",
  },
  {
    icon: Star,
    title: "Full-Time Offer via Campus Placement – EagleByte",
    description: "Received full-time offer via campus placement at EagleByte.",
    details: "Selected after successfully clearing 3 technical and 1 HR interview rounds during the Diploma placement drive.",
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
    borderColor: "border-purple-400/20",
  },
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Achievements</h2>
          <p className="text-muted-foreground text-lg">
            Milestones and recognition along my journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => {
            const hoverShadows: Record<string, string> = {
              "text-yellow-400": "hover:shadow-[0_0_30px_rgba(250,204,21,0.2)]",
              "text-orange-400": "hover:shadow-[0_0_30px_rgba(251,146,60,0.2)]",
              "text-purple-400": "hover:shadow-[0_0_30px_rgba(192,132,252,0.2)]",
              "text-blue-400": "hover:shadow-[0_0_30px_rgba(96,165,250,0.2)]",
              "text-green-400": "hover:shadow-[0_0_30px_rgba(74,222,128,0.2)]",
              "text-cyan-400": "hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]",
            }
            return (
            <div
              key={index}
              className={`group relative bg-card border ${achievement.borderColor} rounded-xl p-6 hover:scale-[1.03] ${hoverShadows[achievement.color]} transition-all duration-300`}
            >
              {/* Glow Effect */}
              <div
                className={`absolute inset-0 ${achievement.bgColor} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl`}
              />

              <div className="relative">
                <div
                  className={`w-14 h-14 rounded-xl ${achievement.bgColor} flex items-center justify-center mb-4`}
                >
                  <achievement.icon className={`w-7 h-7 ${achievement.color}`} />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">
                  {achievement.title}
                </h3>
                <p className={`font-medium mb-2 ${achievement.color}`}>
                  {achievement.description}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {achievement.details}
                </p>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>
  )
}
