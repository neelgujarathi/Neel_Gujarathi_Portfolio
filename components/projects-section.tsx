"use client"

import { useState } from "react"
import { Globe, Heart, BookOpen, Cpu, ShoppingCart, Play, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: "aura",
    number: "01",
    name: "CareerConnect - AI Powered Job Portal",
    icon: Globe,
    tagline: "AI-Powered Hiring & Interview Preparation Platform",
    tags: ["GroqCloud API", "Node.js", "Express.js", "Mongo DB", "React.js", "Postman", "GitHub", "Render", "Cloudinary"],
    problem:
      "Current recruitment systems are highly fragmented and inefficient. Job seekers often apply blindly without understanding how well their skills match a role, while recruiters spend significant time manually screening resumes with limited insights into candidate suitability. Additionally, there is a lack of intelligent feedback systems — candidates do not receive guidance on missing skills, interview preparation, or career direction, and recruiters lack tools to generate structured job descriptions or analyze applicant data effectively. This gap leads to poor hiring decisions, low transparency, and inefficient communication between candidates and recruiters.",
    architecture: "React Frontend → Node.js/Express Backend → MongoDB Atlas + Cloudinary → GroqCloud AI APIs → WebSocket (Real-time Communication)",
    tradeoffs:
      "Chose MongoDB for flexible schema design to handle dynamic resumes and job data, at the cost of complex relational querying compared to SQL databases. Prioritized development speed and scalability over strict relational consistency.",
    features: [
      "AI Resume Matcher with skill-gap analysis and match scoring",
      "AI Career Assistant for job insights and interview question generation",
      "Real-time recruiter–candidate messaging system using WebSockets",
      "Interactive dashboards with analytics on applications, skills, and hiring trends",
      "Secure authentication & cloud-based resume management with JWT and Cloudinary"
    ],
    videoUrl: "/videos/carrerconnect-app.webm",
    github : "https://github.com/neelgujarathi/CareerConnect",
    access: "https://careerconnect-project.onrender.com/"
  },
  {
    id: "petguard",
    number: "02",
    name: "ZoomClone - Real Time Video Calling Web App",
    icon: Heart,
    tagline: "Real-Time Video Communication Platform with WebRTC & Scalable Socket Architecture",
    tags: ["Web Socket", "WebRTC", "React.js", "Node.js", "Express.js", "MongoDB", "Bootstrap", "GitHub", "Render"],
    problem:
      "Traditional video conferencing solutions are often resource-heavy, require installations, and lack seamless real-time communication for web-based users. Additionally, handling low-latency video streaming, synchronization, and real-time interaction in browsers remains a complex challenge.",
    architecture: "React Frontend → WebRTC (Peer-to-Peer Media) → Socket.io Signaling Server (Node.js/Express) → MongoDB (Chat & Session Data)",
    tradeoffs:
      "Used WebRTC for peer-to-peer communication to achieve low-latency video streaming, at the cost of increased complexity in connection management and scalability for large group calls.",
    features: [
      "Real-time video & audio communication using WebRTC",
      "Socket.io-based signaling for peer connection and room management",
      "Integrated live chat synchronized with video sessions",
      "One-click meeting creation & join via unique room IDs",
      "Auto-reconnect and session handling for uninterrupted calls"
    ],
    videoUrl: "/videos/ZoomClone.webm",
    github : "https://github.com/neelgujarathi/ZoomClone",
    access: "https://zoomclone-project.onrender.com/"
  },
  {
    id: "gyansetu",
    number: "03",
    name: "Wanderlust : Accommodation Booking site",
    icon: BookOpen,
    tagline: "Full-Stack Accommodation Booking Platform with Secure Listings & Cloud Media Management",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs", "Bootstrap", "Cloudinary"],
    problem:
      "Finding and managing accommodation listings online is often fragmented, lacking reliable property data, user feedback, and efficient management tools for property owners. Existing solutions either limit customization or fail to provide seamless interaction between users and listing owners.",
    architecture: "React Frontend → Node.js/Express REST APIs → MongoDB (Listings & Users) → Cloudinary (Media Storage)",
    tradeoffs:
      "Used MongoDB for flexible schema design to handle dynamic property listings and user-generated content, at the cost of complex relational querying compared to SQL-based systems.",
    features: [
      "Dynamic property listing & search with filters for price, location, and preferences",
      "Secure authentication with role-based access for users and property owners",
      "Cloud-based image upload and management using Cloudinary",
      "Owner dashboard to add, edit, and manage accommodation listings",
      "User comments & feedback system for better decision-making"
    ],
    videoUrl: "/videos/wanderlust.webm",
    github : "https://github.com/neelgujarathi/Major-Project",
    access: "https://wanderlust-project.onrender.com/"
  },
  {
    id: "cuda",
    number: "04",
    name: "E-Commerce Offset Printing Product Website",
    icon: Cpu,
    tagline: "Custom Printing E-Commerce Platform with Dynamic Order Management & Email Automation",
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "PHPMailer", "MySQL","jQuery"],
    problem:
      "Traditional printing services rely heavily on offline communication, making it difficult for customers to customize orders, view detailed specifications, and track requests efficiently. There is a need for a digital platform that streamlines customization, ordering, and communication for printing services.",
    architecture: "Frontend (HTML/CSS/Bootstrap/JS/jQuery) → PHP Backend → MySQL Database → PHPMailer (Email Notifications)",
    tradeoffs:
      "Used PHP-based monolithic architecture for simplicity and faster development, at the cost of limited scalability and modularity compared to modern microservices or MERN-based architectures.",
    features: [
      "Dynamic product catalog with detailed printing specifications (GSM, color, lamination)",
      "Custom design upload during order placement",
      "Secure user authentication and order management system",
      "Automated email notifications using PHPMailer",
      "Flexible payment selection with online/offline options"
    ],
    videoUrl: "/videos/offset.webm",
    github : "https://github.com/neelgujarathi/offsetprinting",
    access: "Not Deployed"
  },
  {
    id: "ecommerce",
    number: "05",
    name: "Task Management System",
    icon: ShoppingCart,
    tagline: "Full-Stack Task Management System with Role-Based Access & Real-Time Notifications.",
    tags: ["React", "Bootstrap", "Express.js", "Node.js", "MongoDB", "GitHub"],
    problem:
      "Managing tasks across users and teams becomes inefficient without proper access control, real-time updates, and centralized monitoring. Existing simple task tools lack role-based management and scalable backend systems for tracking user activity.",
    architecture: "React Frontend → Node.js/Express REST APIs → MongoDB (Users & Tasks) → Real-Time Notification Layer",
    tradeoffs:
      "Implemented REST-based architecture for simplicity and scalability, while real-time notifications add complexity in synchronization and state management across users.",
    features: [
      "Role-based authentication with Admin and User access control",
      "Task creation, update, and deletion with status tracking",
      "Admin dashboard for monitoring users and managing tasks",
      "Real-time notifications for task updates and changes",
      "Secure backend APIs with protected routes and data validation"
    ],
    videoUrl: "/videos/prime.webm",
    github : "https://github.com/neelgujarathi/primetrade-backend-assignment",
    access: "https://primetrade-backend-assignment-sjou.onrender.com/"
  },
]

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(projects[0])
  const [showVideo, setShowVideo] = useState(false)

  return (
    <section id="projects" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Projects Console</h2>
          <p className="text-muted-foreground text-lg">
            Select a system below to view architectural breakdowns and details
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Project List */}
          <div className="space-y-3">
            {projects.map((project, index) => {
              const projectColors = [
                { border: "border-l-cyan-500", bg: "bg-cyan-500/20", text: "text-cyan-400", hover: "hover:shadow-[0_0_25px_rgba(6,182,212,0.2)]" },
                { border: "border-l-green-500", bg: "bg-green-500/20", text: "text-green-400", hover: "hover:shadow-[0_0_25px_rgba(34,197,94,0.2)]" },
                { border: "border-l-yellow-500", bg: "bg-yellow-500/20", text: "text-yellow-400", hover: "hover:shadow-[0_0_25px_rgba(234,179,8,0.2)]" },
                { border: "border-l-pink-500", bg: "bg-pink-500/20", text: "text-pink-400", hover: "hover:shadow-[0_0_25px_rgba(236,72,153,0.2)]" },
                { border: "border-l-purple-500", bg: "bg-purple-500/20", text: "text-purple-400", hover: "hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]" },
              ]
              const colors = projectColors[index % projectColors.length]
              const isActive = activeProject.id === project.id
              
              return (
              <button
                key={project.id}
                onClick={() => {
                  setActiveProject(project)
                  setShowVideo(true)
                }}
                className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 ${
                  isActive
                    ? `bg-card border-l-4 ${colors.border} border border-border shadow-lg ${colors.hover.replace('hover:', '')}`
                    : `bg-card/50 border border-transparent hover:border-border ${colors.hover}`
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                    isActive
                      ? colors.bg
                      : "bg-muted group-hover:scale-110"
                  }`}
                >
                  <project.icon
                    className={`w-6 h-6 transition-colors ${
                      isActive
                        ? colors.text
                        : "text-muted-foreground"
                    }`}
                  />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-mono">
                    SYS.{project.number}
                  </p>
                  <p className={`font-semibold transition-colors ${isActive ? colors.text : "text-foreground"}`}>{project.name}</p>
                </div>
              </button>
            )})}
          </div>

          {/* Project Details */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-card border border-border overflow-hidden">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="p-6 md:p-8">
                <h3 className="text-3xl font-bold mb-2 text-foreground">
                  {activeProject.name}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {activeProject.tagline}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Video Section */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-3">
                    Project Demo
                  </h4>
                  <div className="relative aspect-video rounded-lg bg-muted overflow-hidden border border-border">
                    {showVideo ? (
                      <div className="relative w-full h-full">
                        <video
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        muted
                        key={activeProject.videoUrl}
                        src={activeProject.videoUrl}
                      >
                          Your browser does not support the video tag.
                        </video>
                        <button
                          onClick={() => setShowVideo(false)}
                          className="absolute top-2 right-2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                          aria-label="Close video"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-3">
                          <Play className="w-8 h-8 text-primary ml-1" />
                        </div>
                        <p className="text-muted-foreground text-sm mb-4">Watch Demo Video</p>
                        <Button
                          onClick={() => setShowVideo(true)}
                          className="bg-primary hover:bg-primary/90"
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Play Video
                        </Button>
                        <p className="text-xs text-muted-foreground mt-3">
                          Add video to /public/videos/{activeProject.id}-demo.mp4
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Problem */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-3">
                    The Problem
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {activeProject.problem}
                  </p>
                </div>

                {/* Architecture */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-3">
                    Architecture Flow
                  </h4>
                  <div className="p-4 rounded-lg bg-muted/30 border border-border font-mono text-sm text-foreground">
                    {activeProject.architecture}
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-3">
                    GitHub Url
                  </h4>
                  <div className="p-4 rounded-lg bg-muted/30 border border-border font-mono text-sm text-foreground">
                    {activeProject.github}
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-3">
                    Live Project Url
                  </h4>
                  <div className="p-4 rounded-lg bg-muted/30 border border-border font-mono text-sm text-foreground">
                    {activeProject.access}
                  </div>
                </div>

                {/* Two Column Layout */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Trade-offs */}
                  <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
                    <h4 className="text-sm font-semibold text-red-400 uppercase mb-3">
                      Trade-offs
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {activeProject.tradeoffs}
                    </p>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-3">
                      Core Features
                    </h4>
                    <ul className="space-y-2">
                      {activeProject.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-muted-foreground text-sm"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
