"use client"

import { useState, useEffect } from "react"
import { LoadingScreen } from "@/components/loading-screen"
import { StarsBackground } from "@/components/stars-background"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { EducationSection } from "@/components/education-section"
import { CertificatesSection } from "@/components/certificates-section"
import { AchievementsSection } from "@/components/achievements-section"
import { CodeProfilesSection } from "@/components/code-profiles-section"
import { ArticlesSection } from "@/components/articles-section"
import { SoftSkillsSection } from "@/components/soft-skills-section"
import { LearningSection } from "@/components/learning-section"
import { ContactSection } from "@/components/contact-section"
import { ExperienceSection } from "@/components/experience-section"
import { RecommendationsSection } from "@/components/Recommendation"

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check if user has seen loading screen in this session
    const hasSeenLoading = sessionStorage.getItem("hasSeenLoading")
    if (hasSeenLoading) {
      setIsLoading(false)
      setShowContent(true)
    }
  }, [])

  const handleLoadingComplete = () => {
    sessionStorage.setItem("hasSeenLoading", "true")
    setIsLoading(false)
    setTimeout(() => setShowContent(true), 100)
  }

  // Don't render anything until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="fixed inset-0 bg-background" />
    )
  }

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      
      <div
        className={`transition-opacity duration-500 ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <StarsBackground />
        <Navbar />
        
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection/>
          <EducationSection />
          <RecommendationsSection/>
          <CertificatesSection />
          <AchievementsSection />
          {/* <CodeProfilesSection /> */}
          <ArticlesSection />
          <SoftSkillsSection />
          <LearningSection />
          <ContactSection />
        </main>
      </div>
    </>
  )
}
