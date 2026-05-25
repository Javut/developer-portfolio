"use client"

import { useState } from "react"
import { Github, Linkedin, Mail, Send, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Mail, label: "Email", href: "mailto:hello@example.com" }
]

export function ContactSection() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [focused, setFocused] = useState<string | null>(null)

  return (
    <section className="py-24 lg:py-32 px-6 bg-card/30">
      <div className="max-w-3xl mx-auto">
        {/* Contact card */}
        <div className="relative rounded-2xl border border-border bg-card/80 backdrop-blur-md p-8 md:p-12 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-10">
              <p className="text-sm font-medium text-primary mb-3 tracking-wider uppercase">Get in Touch</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">
                {`Let's build something great together`}
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Available for selective projects and collaborations. Reach out to discuss how we can work together.
              </p>
            </div>

            {/* Contact form */}
            <form className="space-y-6 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              {/* Email field */}
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder-transparent focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all peer"
                  placeholder="Email"
                  id="email"
                />
                <label
                  htmlFor="email"
                  className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                    focused === "email" || email
                      ? "-top-2.5 text-xs text-primary bg-card px-1"
                      : "top-3 text-muted-foreground"
                  }`}
                >
                  Your email
                </label>
              </div>

              {/* Message field */}
              <div className="relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder-transparent focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all peer resize-none"
                  placeholder="Message"
                  id="message"
                />
                <label
                  htmlFor="message"
                  className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                    focused === "message" || message
                      ? "-top-2.5 text-xs text-primary bg-card px-1"
                      : "top-3 text-muted-foreground"
                  }`}
                >
                  Your message
                </label>
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-primary py-6 text-base font-semibold group"
              >
                Send Message
                <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            {/* Social links */}
            <div className="flex items-center justify-center gap-6 mt-10 pt-10 border-t border-border">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium hidden sm:inline">{label}</span>
                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
