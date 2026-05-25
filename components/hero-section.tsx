"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-50" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Available for selective projects</span>
        </div>
        
        {/* Main heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance">
          <span className="text-foreground">Engineering robust</span>
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            integrations & scalable
          </span>
          <br />
          <span className="text-foreground">web architectures</span>
        </h1>
        
        {/* Terminal-like component */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="bg-card/80 backdrop-blur-md border border-border rounded-lg p-4 font-mono text-sm text-left">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-chart-4/60" />
              <div className="w-3 h-3 rounded-full bg-primary/60" />
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground">
                <span className="text-primary">$</span> whoami
              </p>
              <p className="text-foreground">Senior Integration & Fullstack Developer</p>
              <p className="text-muted-foreground">
                <span className="text-primary">$</span> cat expertise.txt
              </p>
              <p className="text-foreground">API Connect • MuleSoft • React • Next.js • Cloud Architecture</p>
            </div>
          </div>
        </div>
        
        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="group bg-primary text-primary-foreground hover:bg-primary/90 glow-primary px-8 py-6 text-base font-semibold"
          >
            View Systems & Projects
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-border hover:border-primary/50 hover:bg-primary/5 px-8 py-6 text-base font-semibold"
          >
            Connect
          </Button>
        </div>
      </div>
    </section>
  )
}
