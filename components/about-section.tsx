"use client"

import { Layers, Clock } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="relative py-24">
      <div className="page-container">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left Content */}
          <div className="lg:col-span-3">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              How I Think About Engineering
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8">
              I don&apos;t just use tools — I try to understand{" "}
              <span className="text-primary">why</span> they work.
            </p>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                When I work on a project, my first question isn&apos;t &quot;what framework should
                I use?&quot; It&apos;s &quot;how should data flow through this system?&quot;
              </p>
              <p>
                I&apos;m drawn to backend development because that&apos;s where the interesting
                decisions happen — how to structure APIs, how to model data, how to
                handle errors gracefully. The frontend is important, but the backend
                is where systems either scale or break.
              </p>
              <p>
                Every day, I practice Data Structures & Algorithms. Not because I love
                leetcode, but because I&apos;ve noticed it changes how I think about
                problems. A solution that seemed complex becomes obvious once you see
                the right structure.
              </p>
            </div>

            {/* Approach Cards */}
            <div className="mt-12">
              <h3 className="text-sm font-semibold tracking-wider text-muted-foreground mb-6 uppercase">
                My Approach
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="group p-6 rounded-xl bg-card border border-border hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-green-500/20 transition-all">
                    <Layers className="w-6 h-6 text-green-400" />
                  </div>
                  <h4 className="text-lg font-semibold mb-2 text-foreground group-hover:text-green-400 transition-colors">Systems First</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Before writing code, I map out how components talk to each other.
                    Architecture decisions compound.
                  </p>
                </div>

                <div className="group p-6 rounded-xl bg-card border border-border hover:border-yellow-500/50 hover:shadow-[0_0_30px_rgba(234,179,8,0.15)] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-yellow-500/20 transition-all">
                    <Clock className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h4 className="text-lg font-semibold mb-2 text-foreground group-hover:text-yellow-400 transition-colors">Consistent Practice</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Daily DSA practice isn&apos;t about interview prep — it&apos;s about
                    building pattern recognition.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Snapshot Card */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              {/* Snapshot Card */}
              <div className="group p-6 rounded-xl bg-card border border-border hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                    Snapshot
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    <span className="text-xs text-primary">System Loading...</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Focus", value: "Full Stack Development & Generative AI" },
                    { label: "Daily", value: "DSA Practice" },
                    { label: "Projects", value: "5 End-to-End" },
                    { label: "Mindset", value: "Always Learning" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-semibold text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quote Card */}
              <div className="group mt-6 p-6 rounded-xl bg-card border-l-4 border-l-purple-500 border border-border hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300">
                <blockquote className="text-lg italic text-muted-foreground leading-relaxed">
                  &quot;The best engineers I know understand the system before they
                  understand the syntax.&quot;
                </blockquote>
                <p className="mt-4 text-sm text-muted-foreground">
                  — Personal observation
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
