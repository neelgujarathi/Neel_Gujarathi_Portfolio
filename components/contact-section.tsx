"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin, Send } from "lucide-react"

const contactLinks = [
  {
    title: "Email",
    value: "neelgujarathi66@gmail.com",
    href: "mailto:neelgujarathi66@gmail.com",
    icon: Mail,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
  },
  {
    title: "GitHub",
    value: "github.com/neelgujarathi",
    href: "https://github.com/neelgujarathi",
    icon: Github,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/neelgujarathi",
    href: "https://www.linkedin.com/in/neelgujarathi/",
    icon: Linkedin,
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const res = await fetch(
        "https://neel-gujarathi-portfolio.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            subject: "Portfolio Contact", // 👈 since backend expects subject
          }),
        }
      )

      if (!res.ok) throw new Error("Failed")

      alert("Message sent successfully!")

      setFormData({
        name: "",
        email: "",
        message: "",
      })
    } catch (error) {
      alert("Failed to send message")
    }

    setIsSubmitting(false)
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let&apos;s Connect
            </h2>

            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              I&apos;m currently open to internship and entry-level opportunities.
              If you&apos;d like to discuss a project or just say hello, feel free to reach out.
            </p>

            <div className="space-y-4">
              {contactLinks.map((link, index) => {
                const hoverColors = [
                  { border: "hover:border-cyan-500/50", shadow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]" },
                  { border: "hover:border-gray-500/50", shadow: "hover:shadow-[0_0_30px_rgba(107,114,128,0.15)]" },
                  { border: "hover:border-blue-500/50", shadow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]" },
                ]
                const colors = hoverColors[index % hoverColors.length]

                return (
                  <a
                    key={link.title}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-5 rounded-xl bg-card border border-border ${colors.border} ${colors.shadow} transition-all duration-300 group`}
                  >
                    <div className={`w-12 h-12 rounded-xl ${link.bgColor} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                      <link.icon className={`w-6 h-6 ${link.color}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{link.title}</h3>
                      <p className="text-muted-foreground text-sm">{link.value}</p>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right Content */}
          <div className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] transition-all duration-300">
            <h3 className="text-2xl font-bold mb-6 text-foreground">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Your Name..."
                required
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border"
              />

              {/* Email */}
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Your Email..."
                required
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border"
              />

              {/* Message */}
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Your message..."
                rows={5}
                required
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border"
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary"
              >
                <Send className="w-5 h-5 mr-2" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>

            </form>
          </div>
        </div>
      </div>
    </section>
  )
}