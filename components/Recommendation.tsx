"use client"

import { useState } from "react"
import { X, Building2, Calendar, Quote, Download } from "lucide-react"

const recommendations = [
  {
    id: 1,
    name: "Letter of Recommendation",
    company: "Rebert Technology Pvt Ltd",
    role: "Backend Developer Intern",
    date: "2025",
    image: "/lor.jpg",
    pdf: "/Neel Gujarathi LOR.pdf",
    highlights: [
      "Demonstrated strong backend development skills",
      "Solved complex problems efficiently",
      "Worked effectively in a team environment",
    ],
  },
]

export function RecommendationsSection() {
  const [selected, setSelected] = useState<(typeof recommendations)[0] | null>(null)

  return (
    <section id="recommendations" className="relative py-24 bg-card/30">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What People Say About Me
          </h2>
          <p className="text-muted-foreground text-lg">
            Professional recommendations based on real industry experience
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, index) => {
            const hoverColors = [
              "hover:shadow-[0_0_30px_rgba(249,115,22,0.2)]",
              "hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]",
              "hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]",
            ]

            return (
              <div
                key={rec.id}
                className={`group bg-card border border-transparent rounded-xl overflow-hidden ${hoverColors[index % hoverColors.length]} hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
                onClick={() => setSelected(rec)}
              >

                {/* Preview */}
                <div className="relative h-40 bg-muted overflow-hidden">
                  <img
                    src={rec.image}
                    alt={rec.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">
                      View Full LOR
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold mb-2">{rec.name}</h3>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Building2 className="w-4 h-4" />
                    {rec.company}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4" />
                    {rec.date}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1">
                    {rec.highlights.slice(0, 2).map((point) => (
                      <div key={point} className="flex gap-2 text-sm">
                        <Quote className="w-4 h-4 text-primary mt-1" />
                        <p className="text-muted-foreground">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative bg-card rounded-2xl w-full max-w-6xl h-[95vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-muted hover:bg-muted/80"
            >
              <X className="w-5 h-5" />
            </button>

            {/* A4 PDF Viewer */}
            <div className="flex-1 overflow-auto bg-gray-300 flex justify-center items-start p-6">
              
              {/* A4 Container */}
              <div className="bg-white shadow-lg w-[210mm] min-h-[297mm]">
                <iframe
                  src={selected.pdf}
                  className="w-full h-[1200px]"
                />
              </div>

            </div>

            {/* Details */}
            <div className="p-6 border-t bg-card">
              <h3 className="text-xl font-bold">{selected.name}</h3>
              <p className="text-primary font-medium">{selected.company}</p>
              <p className="text-muted-foreground mb-4">{selected.role}</p>

              {/* Highlights */}
              <div className="mb-4">
                <p className="text-xs uppercase text-muted-foreground mb-2">
                  Highlights
                </p>
                <ul className="space-y-2">
                  {selected.highlights.map((point) => (
                    <li key={point} className="flex gap-2">
                      <Quote className="w-4 h-4 text-primary mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Download */}
              <a
                href={selected.pdf}
                download
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition"
              >
                <Download className="w-4 h-4" />
                Download LOR
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  )
}