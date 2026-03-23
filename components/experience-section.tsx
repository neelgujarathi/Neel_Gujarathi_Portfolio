"use client"
import { Briefcase, Calendar, MapPin } from "lucide-react"

const experience = [
  {
    role: "Backend Developer Intern",
    company: "Rebert Technologies Pvt. Ltd.",
    location: "Pune, India",
    duration: "Nov 2025 - Feb 2025",
    type: "Internship",
    highlights: [
      "Built scalable role-based dashboards (Mentor, Trainer, Student, Admin) with real-time data handling, attendance tracking, and meeting management features.",
      "Integrated Firebase Authentication (SSO) with secure login flows, validation checks, and user profile management for seamless user experience.",
      "Optimized frontend performance by implementing lazy loading and media optimization, reducing page load time by ~30%.",
      "Developed data-driven features like automated leaderboards, assessment analytics, and performance tracking dashboards",
      "Collaborated on API integrations and secure workflows, contributing to payment system implementation and improving overall application reliability."
    ],
    tags: ["Node.js", "Express.js", "MongoDB","REST API", "React.js"],
  },
  {
    role: "Web Developer Intern",
    company: "MentxTV",
    location: "Remote",
    duration: "Jun 2025 - Sep 2025",
    type: "Internship",
    highlights: [
      "Engineered a multi-role dashboard system (Mentor, Mentee, Admin) with scalable architecture and real-time data handling using React and REST APIs.",
      "Developed end-to-end session booking system with filters, pagination, and dynamic scheduling for seamless mentor-student interaction.",
      "Optimized frontend performance by ~25% through efficient state management using React Context API and minimizing unnecessary re-renders.",
      "Designed modern, responsive UI/UX using Tailwind CSS and Framer Motion, enhancing user engagement and cross-device accessibility.",
      "Implemented advanced features including assessment creation modules and secure lecture streaming with controlled access mechanisms."
    ],
    tags: ["JavaScript", "React.js", "HTML/CSS", "Git"],
  },
  {
    role: "Full Stack Developer Trainee",
    company: "Sumago InfoTech Pvt. Ltd.",
    location: "Nashik, India",
    duration: "Jun 2023 - Aug 2023",
    type: "Internship",
    highlights: [
      "Led a development team to design and deliver a complete full-stack billing system from concept to deployment, ensuring timely execution and quality delivery.",
      "Developed an automated billing management system with database integration and dynamic PDF invoice generation, streamlining client billing workflows.",
      "Integrated email notification system to automatically send invoices and payment summaries, improving client communication and reliability.",
      "Optimized system performance by ~30% through efficient database queries and reusable component architecture.",
      "Collaborated cross-functionally on API integration, database design, and testing while implementing SEO and performance optimizations for production-ready applications."
    ],
    tags: ["HTML", "CSS", "JavaScript", "jQuery", "PHP", "Bootstrap"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience</h2>
          <p className="text-muted-foreground text-lg">
            My professional journey and work history
          </p>
        </div>
        <div className="max-w-4xl mx-auto space-y-6">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-primary/30 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <Briefcase className="w-3 h-3 text-primary-foreground" />
              </div>
              <div className="group bg-card border border-border rounded-xl p-6 ml-4 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>
                <div className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-green-500/10 text-green-400 border border-green-500/20 mb-4">
                  {exp.type}
                </div>
                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-muted-foreground text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}