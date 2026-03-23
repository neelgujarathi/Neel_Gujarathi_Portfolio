"use client"

import { GraduationCap, Calendar, MapPin } from "lucide-react"

const education = [
  {
    degree: "Bachelor of Engineering (B.E.) in Computer Engineering",
    institution: "Sinhgad College Of Engineering",
    location: "Pune, India",
    duration: "2024 - 2027",
    grade: "CGPA: 9.57/10 - Currently in 3rd year",
    highlights: [
      "Specialized in Data Structures & Algorithms",
      "Coursework: Operating Systems, DBMS, Computer Networks, System Design",
      "Participated in multiple hackathons",
    ],
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "MET's Bhujbal Knowledge City",
    location: "Nashik, India",
    duration: "2021 - 2024",
    grade: "Percentage: 90%",
    highlights: [
      "Ranked 2nd in Computer Engineering Department",
      "Successfully selected in Campus Placement Drive (Final Year)"
    ],
  }
]

export function EducationSection() {
  return (
    <section id="education" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Education</h2>
          <p className="text-muted-foreground text-lg">
            My academic journey and qualifications
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-primary/30 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="w-3 h-3 text-primary-foreground" />
              </div>

              <div className="group bg-card border border-border rounded-xl p-6 ml-4 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-primary font-medium">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <Calendar className="w-4 h-4" />
                      {edu.duration}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4" />
                      {edu.location}
                    </div>
                  </div>
                </div>

                <div className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-green-500/10 text-green-400 border border-green-500/20 mb-4">
                  {edu.grade}
                </div>

                <ul className="space-y-2">
                  {edu.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-muted-foreground text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
