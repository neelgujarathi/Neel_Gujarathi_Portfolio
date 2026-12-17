"use client"

import { useState } from "react"
import { Globe, Heart, BookOpen, Cpu, ShoppingCart, Play, X, Sprout, BrainCircuit } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
    {
    id: "knowledgehub",
    number: "01",
    name: "KnowledgeHub AI – Enterprise AI-Powered Knowledge Management & Document Intelligence Platform",
    icon: BrainCircuit,
    tagline: "Secure Enterprise Knowledge Platform with Permission-Aware RAG, Intelligent Document Lifecycle Management, and AI Governance",
    tags: [
      "Java 17+", "Spring Boot ", "Spring Security", "Spring Data JPA","React", "TypeScript",
      "Python",  "FastAPI", "LangChain", "RAG", "GroqCloud API", "ChromaDB", "PostgreSQL", "Redis", 
      "Apache Kafka", "RESTful APIs", "JWT","RBAC"

    ],
    problem:
      "Organizations manage large volumes of internal documents, making it difficult for employees to quickly find accurate and relevant information across scattered knowledge repositories. Traditional document management systems lack intelligent search, while basic AI chatbots often fail to enforce document-level access permissions and provide reliable source references. Additionally, organizations need centralized control over AI usage, token consumption, and operational costs. KnowledgeHub AI addresses these challenges through a secure, AI-powered knowledge management platform with permission-aware RAG, intelligent document management, and centralized AI governance.",
    architecture:
      "React + TypeScript Frontend (Super Admin, Department Manager, Knowledge Editor, Employee, and Guest interfaces) → Spring Boot Core Backend (JWT authentication, Spring Security, RBAC, document permissions, user onboarding, document lifecycle, audit logging, and AI governance) → PostgreSQL (users, departments, permissions, document metadata, versions, and governance records). The backend integrates with a separate Python/FastAPI AI service powered by LangChain and RAG, using ChromaDB for vector-based retrieval and configurable embedding and LLM providers for context-aware responses with source references.Redis supports caching and rate limiting, while Apache Kafka handles asynchronous announcement processing.",
   tradeoffs: [
  "Separate AI Service: Kept AI processing in a dedicated Python/FastAPI service instead of mixing LLM and document-retrieval logic into the Spring Boot backend.",

  "Security Before AI Retrieval: Designed document-level authorization as part of the retrieval workflow so that unauthorized document content is not passed into the AI generation context.",

  "Centralized AI Governance: Introduced employee-level token allocation, usage limits, and budget controls to make AI consumption manageable rather than allowing unrestricted model usage.",

  "Configurable Model Strategy: Designed model selection around query complexity and configurable model providers to balance response quality, latency, and API costs.",

  "Asynchronous Processing: Used Kafka for announcement processing to separate asynchronous event handling from the main request-response workflow.",

  "Performance Controls: Used Redis-based caching and rate limiting to reduce repeated processing and control request frequency."
],
features: [
      "Permission-Aware RAG & Enterprise AI Search — Employees can ask natural-language questions about approved internal documents. Retrieval respects user permissions, and generated responses include relevant source references and document context.",
      "Advanced Document Lifecycle Management — Upload and manage multiple document versions, compare versions, select active versions, manage document expiration, and control document availability",
      "AI-Powered Document Testing Before Publishing — Knowledge Editors can evaluate newly uploaded documents through AI queries before making them available to employees.",
      "Granular Role-Based Access Control — Five distinct roles: Super Admin, Department Manager, Knowledge Editor, Employee, and Guest, with document-level permissions controlling viewing, downloading, and AI access.",
      "Automated Employee Invitation & Onboarding — Managers invite employees through email. Employees receive invitations, accept them, set passwords, and proceed through the activation workflow.",
      "Temporary Secure Document Sharing — Authorized users can generate document-sharing links with configurable expiration for temporary access by employees or guests.",
      "Centralized AI Token Governance — Administrators can allocate individual or bulk monthly token quotas, monitor consumption, configure usage limits, and manage AI budgets.",
      "Emergency AI Quota Requests — Employees can request additional AI tokens with a justification, allowing administrators to review and approve exceptional requests.",
      "Intelligent LLM Model Routing — Route queries between Fast and Advanced models according to query complexity, with configurable model and response-token controls.",
      "AI Cost & Usage Analytics — Monitor token consumption, model-wise usage, department-level spending, request costs, and quota utilization.",
      "Event-Driven Announcements — Apache Kafka supports asynchronous announcement processing across the platform.",
      "Backend Security & Operational Controls — JWT authentication, Spring Security, document access controls, audit logging, Redis-based rate limiting, and controlled AI service integration."
    ],
    videoUrl: "/videos/KnowledgeHub_AI.mp4",
    github: "https://github.com/neelgujarathi/knowledgehub-ai-showcase", 
    access: "Source Code: Maintained privately. The public repository contains project documentation, architecture diagrams, feature descriptions, and application screenshots. Source access can be shared upon request" 
  },
  {
    id: "agrinova",
    number: "02",
    name: "AgriNova - AI-Powered Smart Agriculture Platform",
    icon: Sprout,
    tagline: "Multi-Role Agri-Tech Ecosystem with AI Crop Diagnostics, Voice Assistant & Marketplace",
    tags: [
      "TypeScript", "TanStack Query", "Java SpringBoot", "LLM","RAG", "LangChain",
      "FastAPI", "Python",  "GroqCloud API", "OpenRouter", "RESTful APIs",
      "PostgreSQL", "Supabase","WebSocket","Render", "Vercel","TailwindCSS",
    ],
    problem:
      "Indian farmers lack a single platform that connects them to AI-driven agronomic guidance, real-time market intelligence, equipment rentals, and buyer discovery — forcing them to rely on fragmented WhatsApp groups, middlemen, and guesswork for crop health decisions. Existing agri-tech tools are either English-only (excluding regional-language farmers), text-only (unusable for low-literacy users), or single-purpose (weather-only, price-only), with no unified system connecting farmers, buyers, agronomy experts, equipment owners, and delivery partners. AgriNova was built to close this gap with one platform serving all seven stakeholder roles in the agricultural supply chain.",
    architecture:
      "React + TypeScript Frontend (7 role-based portals: Farmer, Buyer, Expert, Equipment Owner, Customer, Delivery Partner, Admin) → RESTful Core API (auth, verification, orders, dashboards, PostgreSQL) + Python/FastAPI AI Microservice (Groq Whisper for multilingual voice transcription, Llama 3.3 tool-calling agent for weather/mandi-price/knowledge retrieval, OpenRouter/Gemini 2.5 Flash Vision for crop image diagnostics) → WebSocket layer for real-time farmer↔buyer↔expert messaging → TanStack Query + axios-cache-interceptor for client-side data caching across all portals.",
    tradeoffs:
      "Split the AI workload into a dedicated Python/FastAPI microservice separate from the main SpringBoot backend — trading single-deployment simplicity for access to Python's LLM/audio tooling (Groq SDK, gTTS, pydub) and independent scaling of AI-heavy endpoints. For the multi-module diagnostic report, chose to fetch each selected module (crop health, disease detection, weather, etc.) as an independent parallel LLM call rather than one combined prompt — increasing total API calls but eliminating the failure mode where a vision-heavy prompt would silently starve text-only modules of attention, trading a few hundred milliseconds of extra latency for reliability of output. On the frontend, prioritized stale-while-revalidate caching (60s TTL) over always-fresh data for dashboard stats, accepting brief data staleness in exchange for near-instant repeat page loads across 50+ routes.",
    features: [
      "AI Crop Diagnostic Reports — farmers select from 10 analysis modules (crop health, disease/pest detection, weather, irrigation, fertilizer, market price, profit/ROI, harvest readiness); vision-capable LLM analyzes uploaded crop/soil photos and generates a structured, downloadable PDF report with a professional letterhead",
      "Multilingual Voice Farm Assistant — speech-to-text via Groq Whisper with language-specific prompting (Hindi, Marathi, Gujarati, Tamil, Telugu, Bengali), tool-calling agent that autonomously decides when to fetch live weather, mandi prices, or agronomic knowledge, and responds with generated speech (gTTS) in the farmer's language",
      "7 Role-Based Portals with route-level access control — Farmer, Buyer, Expert, Equipment Owner, Customer, Delivery Partner, and Admin, each with tailored dashboards, analytics, and workflows",
      "Real-Time Messaging — WebSocket-based chat between farmers, buyers, and agronomy experts for direct negotiation and consultation",
      "Farmer Verification Workflow — document-based KYC gating access to marketplace features, with pending/approved/rejected states and admin review dashboard",
      "One-Click PDF Report Generation — client-side rendering of AI diagnostic results into a branded, print-ready PDF via html2pdf.js, no server round-trip required",
      "Performance-Optimized Multi-Page Architecture — response caching, background prefetching, and cold-start mitigation (backend keep-alive pings) across 50+ routes to eliminate redundant loading states on navigation"
    ],
    videoUrl: "/videos/AgriNova-compressed.mp4",
    github: "https://github.com/neelgujarathi/AgriNova", 
    access: "https://agrinova-omega-ten.vercel.app" 
  },
  {
    id: "aura",
    number: "03",
    name: "CareerConnect - AI Powered Job Portal",
    icon: Globe,
    tagline: "AI-Powered Hiring & Interview Preparation Platform",
    tags: ["GroqCloud API", "Node.js", "Express.js", "Mongo DB", "React.js", "Postman", "GitHub", "Render", "Cloudinary"],
    problem:
      "Current recruitment systems are highly fragmented and inefficient. Job seekers often apply blindly without understanding how well their skills match a role, while recruiters spend significant time manually screening resumes with limited insights into candidate suitability. Additionally, there is a lack of intelligent feedback systems — candidates do not receive guidance on missing skills, interview preparation, or career direction, and recruiters lack tools to generate structured job descriptions or analyze applicant data effectively. This gap leads to poor hiring decisions, low transparency, and inefficient communication between candidates and recruiters.",
    architecture: "React Frontend → Node.js/Express Backend → MongoDB + Cloudinary → GroqCloud AI APIs → WebSocket (Real-time Communication)",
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
    number: "04",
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
    number: "05",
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
    number: "06",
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
    number: "07",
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

                    <ul className="list-disc pl-5 space-y-3 text-muted-foreground text-sm leading-relaxed">
                      {(Array.isArray(activeProject.tradeoffs)
                        ? activeProject.tradeoffs
                        : [activeProject.tradeoffs]
                      ).map((tradeoff: string, index: number) => {
                        const separatorIndex = tradeoff.indexOf(":");

                        return (
                          <li key={index}>
                            {separatorIndex !== -1 ? (
                              <>
                                <strong className="text-foreground">
                                  {tradeoff.substring(0, separatorIndex)}:
                                </strong>
                                {tradeoff.substring(separatorIndex + 1)}
                              </>
                            ) : (
                              tradeoff
                            )}
                          </li>
                        );
                      })}
                    </ul>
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
