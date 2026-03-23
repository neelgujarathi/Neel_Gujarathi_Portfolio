"use client"

import { Button } from "@/components/ui/button"
import { FileText, Mail, FolderOpen, ChevronDown } from "lucide-react"
import { OrbitalAnimation } from "./orbital-animation"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="page-container w-full">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-5rem)]">

            {/* ── Left: Text content ───────────────────────────────────────── */}
            <div className="relative z-10 flex flex-col justify-center py-12">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-8 w-fit">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-green-400 text-sm">Open to Opportunities</span>
              </div>

              {/* Name */}
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="text-foreground">Neel   </span>
                <span className="text-foreground">Gujarathi</span>
              </h1>

              {/* Role */}
              <p className="text-xl md:text-2xl text-muted-foreground mb-6">
               Software Developer{" "}
                <span className="text-muted-foreground/50">·</span>{" "}
                <span className="text-primary">DSA Enthusiast</span>{" "}
                <span className="text-muted-foreground/50">·</span>{" "}
                Scalable Systems
              </p>

              {/* Description */}
              <p className="text-muted-foreground text-lg mb-10 max-w-xl leading-relaxed">
                I develop high-quality software by focusing on fundamentals — writing clean code, optimizing performance, and building systems that scale.
Currently focused on mastering Data Structures & Algorithms, modern web technologies, and exploring Generative AI to solve real-world problems efficiently.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  className="bg-primary hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(56,189,248,0.3)] text-primary-foreground rounded-lg px-6 py-6 text-base transition-all duration-300"
                >
                  <a href="#projects">
                    <FolderOpen className="w-5 h-5 mr-2" />
                    View Projects
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="border-border hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-400 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] rounded-lg px-6 py-6 text-base transition-all duration-300"
                >
                  {/* /NeelGujarathi_Resume.pdf */}
                  <a href="" target="_blank">
                    <FileText className="w-5 h-5 mr-2" />
                    Download CV
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="border-border hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-purple-400 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] rounded-lg px-6 py-6 text-base transition-all duration-300"
                >
                  <a href="#contact">
                    <Mail className="w-5 h-5 mr-2" />
                    Get in Touch
                  </a>
                </Button>
              </div>
            </div>

            {/* ── Right: Orbital animation ─────────────────────────────────── */}
            {/*
              - hidden on mobile, flex on lg+
              - items-center  → vertically centred in the grid row
              - justify-end   → pushed to the RIGHT edge of the column
              - pl-4          → small breathing room from centre gap
            */}
           <div className="hidden lg:flex items-center justify-end pr-0 pl-2 w-[600px] -mr-10">
            <OrbitalAnimation />
          </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
