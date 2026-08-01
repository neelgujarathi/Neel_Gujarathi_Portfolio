"use client"

import { useState } from "react"
import { Award, ExternalLink, X, Calendar, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const certificates = [
  {
    id: 1,
    name: "Forward Program Certificate",
    issuer: "McKinsey.org",
    date: "Jun 2026",
    image: "/certificates/forward program certificate.png",
    skills: ["Problem-Solving", "Structured Communication", "Adaptability & Resilience", "Digital Toolkit", "Future-of-Work Skills"],
  },
  {
    id: 2,
    name: "Internship Completion Certificate",
    issuer: "Rebert Technology Pvt Ltd",
    date: "2025",
    image: "/certificates/rebert.jpg",
    skills: ["React", "Node.js", "Express.js", "MongoDB", "RESTful API", "Git", "Firebase"],
  },
  {
    id: 3,
    name: "Internship Completion Certificate",
    issuer: "MentxTV",
    date: "2025",
    image: "/certificates/internship1.jpg",
    skills: ["Typescript", "React", "MongoDB"],
  },
  {
    id: 4,
    name: "MERN Stack Development Certificate",
    issuer: "Apna College",
    date: "2025",
    image: "/certificates/mern.jpg",
    skills: ["React", "Node.js", "Express.js", "MongoDB", "REstful API"],
  },
  {
    id: 5,
    name: "Software Engineering Job Simulation Certificate",
    issuer: "JP Morgan Chase & Co.",
    date: "2025",
    image: "/certificates/jpmorgan.jpg",
    skills: ["software fundamentals", "Communication skills", "CPP"],
  },
  {
    id: 6,
    name: "Generative AI Unleashing Certificate",
    issuer: "Infosys",
    date: "2025",
    image: "/certificates/infosys.jpg",
    skills: ["AI fundamentals", "GenAI", "ML basics"],
  },
  {
    id: 7,
    name: "GenAI Powered Data Analytics Certificate",
    issuer: "Tata",
    date: "2025",
    image: "/certificates/tata.png",
    skills: ["Data Analytics", "SQL"],
  },
  {
    id: 8,
    name: "Technology Job Simulation Certificate",
    issuer: "Deloitte",
    date: "2025",
    image: "/certificates/deloitte.jpg",
    skills: ["New Technology Introducations", "Scalability", "Architecture"],
  },
  {
    id: 9,
    name: "Research Paper Publication Certificate",
    issuer: "Own Research",
    date: "2024",
    image: "/certificates/paper.jpg",
    skills: ["Research", "Paper Formatting", "Presentation"],
  },
  {
    id: 10,
    name: "Solutions Architecture Job Simulation Certificate",
    issuer: "Amazon Web Services",
    date: "2025",
    image: "/certificates/aws.jpg",
    skills: ["System Architecture", "Work Flow"],
  },
  {
    id: 11,
    name: "Industrial Training Completion Certificate",
    issuer: "Sumago",
    date: "2023",
    image: "/certificates/sumago.jpg",
    skills: ["HTML", "CSS", "jQuery", "JavaScript", "PHP"],
  },
  {
    id: 12,
    name: "Best Web Design Award Certificate",
    issuer: "Sumago",
    date: "2023",
    image: "/certificates/award.jpg",
    skills: ["HTML", "CSS", "jQuery", "JavaScript", "PHP"],
  },
  
]

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<(typeof certificates)[0] | null>(null)

  return (
    <section id="certificates" className="relative py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Certifications</h2>
          <p className="text-muted-foreground text-lg">
            Professional certifications and completed courses
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => {
            const hoverColors = [
              "hover:shadow-[0_0_30px_rgba(249,115,22,0.2)]",
              "hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]",
              "hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]",
              "hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]",
              "hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]",
              "hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]",
            ]
            return (
            <div
              key={cert.id}
              className={`group bg-card border border-transparent rounded-xl overflow-hidden ${hoverColors[index % hoverColors.length]} hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
              onClick={() => setSelectedCert(cert)}
            >
              {/* Certificate Image Preview */}
              <div className="relative h-40 bg-muted overflow-hidden">
                <div className="relative h-40 bg-muted overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="w-full h-full object-cover"
                /></div>
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">Click to view</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-foreground mb-2 line-clamp-2">
                  {cert.name}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <Building2 className="w-4 h-4" />
                  {cert.issuer}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                  <Calendar className="w-4 h-4" />
                  {cert.date}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-full text-xs bg-muted text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )})}
        </div>
      </div>

      {/* Modal for Certificate Image */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative bg-card border border-border rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Certificate Image Area */}
            <div className="relative h-64 md:h-80 bg-muted flex items-center justify-center">
               <img
                src={selectedCert.image}
                alt={selectedCert.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {selectedCert.name}
              </h3>
              <p className="text-primary font-medium mb-4">{selectedCert.issuer}</p>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground uppercase mb-1">
                    Issue Date
                  </p>
                  <p className="font-medium text-foreground">{selectedCert.date}</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs text-muted-foreground uppercase mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-sm bg-primary/10 text-primary border border-primary/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
