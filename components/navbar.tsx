"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "About", href: "#about", hoverColor: "hover:text-cyan-400" },
  { label: "Projects", href: "#projects", hoverColor: "hover:text-green-400" },
  { label: "Skills", href: "#skills", hoverColor: "hover:text-yellow-400" },
  { label: "Experience", href: "#experience", hoverColor: "hover:text-red-400" },
  { label: "Education", href: "#education", hoverColor: "hover:text-red-400" },
  { label: "Recommendations", href: "#recommendations", hoverColor: "hover:text-pink-400" },
  { label: "Certificates", href: "#certificates", hoverColor: "hover:text-blue-400" },
  { label: "Achievements", href: "#achievements", hoverColor: "hover:text-purple-400" },
  // { label: "Profiles", href: "#profiles", hoverColor: "hover:text-orange-400" },
  { label: "Soft Skills", href: "#soft-skills", hoverColor: "hover:text-teal-400" },
  { label: "Learning", href: "#learning", hoverColor: "hover:text-lime-400" },
  { label: "Resume", href: "/Neel Gujarathi - Software Developer.pdf", hoverColor: "hover:text-indigo-400" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="page-container">
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? "glass py-3" : "bg-transparent py-4"
      }`}
    >
      
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-xl font-bold shrink-0">
          <span className="text-foreground">Full_Stack</span>
          <span className="text-primary">.Dev</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-muted-foreground ${item.hoverColor} transition-colors text-sm px-2.5 py-1.5 rounded-md hover:bg-white/5`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden xl:block shrink-0">
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-5"
          >
            <a href="#contact">Contact Me</a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden glass mt-2 mx-4 rounded-xl p-6 max-h-[80vh] overflow-y-auto">
          <nav className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-muted-foreground ${item.hoverColor} transition-colors py-2 px-3 rounded-lg hover:bg-white/5`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg mt-4 w-full"
          >
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
              Contact Me
            </a>
          </Button>
        </div>
      )}
    </header>
    </div>
  )
}
