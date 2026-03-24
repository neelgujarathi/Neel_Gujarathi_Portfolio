"use client"

import { useEffect, useState } from "react"
import { Monitor } from "lucide-react"

interface LoadingScreenProps {
  onComplete: () => void
}

// Pre-computed star positions to avoid hydration mismatch
const STAR_POSITIONS = [
  { left: 5, top: 10, delay: 0.5 }, { left: 15, top: 25, delay: 1.2 }, { left: 25, top: 5, delay: 0.8 },
  { left: 35, top: 45, delay: 2.1 }, { left: 45, top: 15, delay: 0.3 }, { left: 55, top: 35, delay: 1.8 },
  { left: 65, top: 55, delay: 2.5 }, { left: 75, top: 20, delay: 0.9 }, { left: 85, top: 40, delay: 1.5 },
  { left: 95, top: 8, delay: 2.0 }, { left: 10, top: 60, delay: 0.7 }, { left: 20, top: 75, delay: 1.1 },
  { left: 30, top: 85, delay: 2.3 }, { left: 40, top: 70, delay: 0.4 }, { left: 50, top: 90, delay: 1.6 },
  { left: 60, top: 65, delay: 2.8 }, { left: 70, top: 80, delay: 0.2 }, { left: 80, top: 95, delay: 1.9 },
  { left: 90, top: 50, delay: 2.6 }, { left: 8, top: 30, delay: 1.0 }, { left: 18, top: 48, delay: 0.6 },
  { left: 28, top: 12, delay: 2.2 }, { left: 38, top: 58, delay: 1.4 }, { left: 48, top: 28, delay: 0.1 },
  { left: 58, top: 78, delay: 2.4 }, { left: 68, top: 38, delay: 1.7 }, { left: 78, top: 68, delay: 0.5 },
  { left: 88, top: 22, delay: 2.9 }, { left: 98, top: 88, delay: 1.3 }, { left: 3, top: 52, delay: 0.8 },
  { left: 13, top: 92, delay: 2.0 }, { left: 23, top: 18, delay: 1.2 }, { left: 33, top: 62, delay: 0.3 },
  { left: 43, top: 82, delay: 2.7 }, { left: 53, top: 42, delay: 1.5 }, { left: 63, top: 72, delay: 0.9 },
  { left: 73, top: 32, delay: 2.1 }, { left: 83, top: 58, delay: 1.8 }, { left: 93, top: 15, delay: 0.4 },
  { left: 7, top: 45, delay: 2.3 }, { left: 17, top: 85, delay: 1.0 }, { left: 27, top: 35, delay: 0.7 },
  { left: 37, top: 95, delay: 2.5 }, { left: 47, top: 55, delay: 1.6 }, { left: 57, top: 25, delay: 0.2 },
  { left: 67, top: 75, delay: 2.8 }, { left: 77, top: 45, delay: 1.1 }, { left: 87, top: 65, delay: 0.6 },
  { left: 97, top: 35, delay: 2.4 }, { left: 12, top: 72, delay: 1.9 },
]

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState("INITIALIZING SYSTEMS")

  useEffect(() => {
    const statuses = [
      "INITIALIZING SYSTEMS",
      "LOADING COMPONENTS",
      "ESTABLISHING CONNECTION",
      "SYSTEM READY",
    ]

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15
        if (newProgress >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return 100
        }
        
        const statusIndex = Math.min(Math.floor(newProgress / 25), statuses.length - 1)
        setStatus(statuses[statusIndex])
        
        return newProgress
      })
    }, 200)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      {/* Stars background */}
      <div className="absolute inset-0 overflow-hidden">
        {STAR_POSITIONS.map((star, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/30 animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Logo */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/30 animate-pulse-glow">
          <Monitor className="w-12 h-12 text-primary" />
        </div>
      </div>

      {/* Brand */}
      <h1 className="text-4xl font-bold mb-12">
        <span className="text-foreground">Software</span>
        <span className="text-primary">.Dev</span>
      </h1>

      {/* Progress bar */}
      <div className="w-80 max-w-[90vw]">
        <div className="h-0.5 bg-muted rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-muted-foreground font-mono tracking-wider">
              {status}
            </span>
          </div>
          <span className="text-muted-foreground font-mono">
            {Math.round(progress)}%
          </span>
        </div>
      </div>
    </div>
  )
}
