"use client"

import { useState } from "react"
import { ExternalLink, Github, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Enterprise API Gateway",
    subtitle: "Unified integration platform for Fortune 500",
    description: "Designed and implemented a centralized API gateway handling 10M+ daily requests with 99.99% uptime.",
    tags: ["API Connect", "Node.js", "Kubernetes", "Redis"],
    image: null,
    hasLiveDemo: true,
    hasSourceCode: true
  },
  {
    title: "Real-time Data Pipeline",
    subtitle: "Event-driven architecture for fintech",
    description: "Built a scalable data streaming solution processing financial transactions in real-time.",
    tags: ["Kafka", "MuleSoft", "PostgreSQL", "Docker"],
    image: null,
    hasLiveDemo: true,
    hasSourceCode: false
  },
  {
    title: "E-commerce Platform",
    subtitle: "Headless commerce with modern stack",
    description: "Full-stack e-commerce solution with headless CMS, optimized for performance and SEO.",
    tags: ["Next.js", "React", "GraphQL", "Stripe"],
    image: null,
    hasLiveDemo: true,
    hasSourceCode: true
  },
  {
    title: "Healthcare Integration Hub",
    subtitle: "HIPAA-compliant data exchange",
    description: "Secure integration platform connecting 50+ healthcare providers with HL7 FHIR standards.",
    tags: ["IBM IIB", "Java", "AWS", "MongoDB"],
    image: null,
    hasLiveDemo: false,
    hasSourceCode: false
  },
  {
    title: "DevOps Automation Suite",
    subtitle: "CI/CD pipeline orchestration",
    description: "Comprehensive DevOps toolkit automating deployments across multi-cloud environments.",
    tags: ["Terraform", "GitHub Actions", "Python", "AWS"],
    image: null,
    hasLiveDemo: true,
    hasSourceCode: true
  },
  {
    title: "Analytics Dashboard",
    subtitle: "Business intelligence platform",
    description: "Interactive analytics dashboard with real-time metrics and custom reporting engine.",
    tags: ["React", "D3.js", "Node.js", "ClickHouse"],
    image: null,
    hasLiveDemo: true,
    hasSourceCode: true
  }
]

export function FeaturedProjects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-24 lg:py-32 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary mb-3 tracking-wider uppercase">Portfolio</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Featured Projects
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of systems and architectures built for enterprise scale
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const isHovered = hoveredIndex === index
            
            return (
              <div
                key={project.title}
                className="group relative rounded-xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-lg"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                  transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease'
                }}
              >
                {/* Project image placeholder */}
                <div className="aspect-video bg-gradient-to-br from-secondary via-card to-secondary relative overflow-hidden">
                  {/* Abstract architectural diagram */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-full h-full p-6">
                      {/* Grid lines */}
                      <div className="absolute inset-6 border border-border/50 rounded-lg" />
                      <div className="absolute inset-10 border border-primary/20 rounded-lg" />
                      
                      {/* Nodes */}
                      <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rounded-full animate-pulse" />
                      <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                      <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-chart-3 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                      <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-chart-4 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
                      
                      {/* Connection lines */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <line x1="25" y1="25" x2="75" y2="25" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                        <line x1="33" y1="75" x2="67" y2="75" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                        <line x1="25" y1="25" x2="33" y2="75" stroke="currentColor" strokeWidth="0.5" className="text-primary/30" />
                        <line x1="75" y1="25" x2="67" y2="75" stroke="currentColor" strokeWidth="0.5" className="text-accent/30" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className={`absolute inset-0 bg-primary/5 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{project.subtitle}</p>
                    </div>
                    <ArrowUpRight className={`w-5 h-5 text-muted-foreground transition-all duration-300 ${isHovered ? 'text-primary translate-x-0.5 -translate-y-0.5' : ''}`} />
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-2 border-t border-border">
                    {project.hasLiveDemo && (
                      <Button variant="ghost" size="sm" className="text-xs h-8 px-3 hover:text-primary hover:bg-primary/5">
                        <ExternalLink className="w-3 h-3 mr-1.5" />
                        Live Demo
                      </Button>
                    )}
                    {project.hasSourceCode && (
                      <Button variant="ghost" size="sm" className="text-xs h-8 px-3 hover:text-primary hover:bg-primary/5">
                        <Github className="w-3 h-3 mr-1.5" />
                        Source
                      </Button>
                    )}
                  </div>
                </div>

                {/* Glow effect on hover */}
                {isHovered && (
                  <div className="absolute inset-0 pointer-events-none rounded-xl" style={{ boxShadow: '0 0 40px rgba(52, 211, 153, 0.15)' }} />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
