"use client"

import { useState } from "react"
import { 
  Workflow, 
  Globe, 
  Server, 
  Code2, 
  Layers, 
  Cloud,
  GitBranch,
  Database
} from "lucide-react"

const techCategories = [
  {
    title: "Architecture & Integration",
    icon: Workflow,
    description: "Enterprise-grade integration solutions",
    technologies: ["API Connect", "MuleSoft", "IBM Integration Bus", "REST/GraphQL"],
    gradient: "from-primary/20 to-primary/5",
    borderColor: "group-hover:border-primary/50",
    size: "col-span-2 row-span-2"
  },
  {
    title: "Frontend & Mobile",
    icon: Code2,
    description: "Modern web experiences",
    technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    gradient: "from-accent/20 to-accent/5",
    borderColor: "group-hover:border-accent/50",
    size: "col-span-2 row-span-1"
  },
  {
    title: "Infrastructure",
    icon: Cloud,
    description: "Scalable cloud solutions",
    technologies: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    gradient: "from-chart-3/20 to-chart-3/5",
    borderColor: "group-hover:border-chart-3/50",
    size: "col-span-2 row-span-1"
  },
  {
    title: "Backend Systems",
    icon: Server,
    description: "High-performance services",
    technologies: ["Node.js", "Python", "Java", "Microservices"],
    gradient: "from-chart-4/20 to-chart-4/5",
    borderColor: "group-hover:border-chart-4/50",
    size: "col-span-1 row-span-1"
  },
  {
    title: "Data Layer",
    icon: Database,
    description: "Database architecture",
    technologies: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
    gradient: "from-primary/20 to-accent/5",
    borderColor: "group-hover:border-primary/50",
    size: "col-span-1 row-span-1"
  }
]

const additionalTech = [
  { icon: Globe, label: "APIs" },
  { icon: Layers, label: "Systems" },
  { icon: GitBranch, label: "DevOps" }
]

export function TechEcosystem() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-24 lg:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary mb-3 tracking-wider uppercase">Tech Ecosystem</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Core Expertise & Stack
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            Building seamless integrations and scalable architectures with industry-leading technologies
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
          {techCategories.map((category, index) => {
            const Icon = category.icon
            const isHovered = hoveredIndex === index
            
            return (
              <div
                key={category.title}
                className={`group relative ${category.size} rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 transition-all duration-300 hover:bg-card ${category.borderColor} cursor-pointer overflow-hidden`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Content */}
                <div className="relative z-10 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-secondary">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{category.title}</h3>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
                  
                  <div className="mt-auto flex flex-wrap gap-2">
                    {category.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded-md bg-secondary/80 text-secondary-foreground border border-border/50 transition-colors group-hover:bg-primary/10 group-hover:border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Hover glow */}
                <div className={`absolute inset-0 rounded-xl transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} style={{ boxShadow: 'inset 0 0 60px rgba(52, 211, 153, 0.1)' }} />
              </div>
            )
          })}
        </div>

        {/* Additional icons */}
        <div className="flex items-center justify-center gap-8 mt-12">
          {additionalTech.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
