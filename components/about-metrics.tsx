"use client"

import { useEffect, useState } from "react"

const metrics = [
  { value: 12, suffix: "+", label: "Years Experience" },
  { value: 150, suffix: "+", label: "Integrations Deployed" },
  { value: 50, suffix: "+", label: "Architectures Completed" },
  { value: 99.9, suffix: "%", label: "System Uptime" }
]

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [current, setCurrent] = useState(0)
  
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let step = 0
    
    const timer = setInterval(() => {
      step++
      if (step >= steps) {
        setCurrent(value)
        clearInterval(timer)
      } else {
        setCurrent(Math.min(increment * step, value))
      }
    }, duration / steps)
    
    return () => clearInterval(timer)
  }, [value])
  
  const displayValue = value % 1 !== 0 ? current.toFixed(1) : Math.floor(current)
  
  return (
    <span className="tabular-nums">{displayValue}{suffix}</span>
  )
}

export function AboutMetrics() {
  return (
    <section className="py-24 lg:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Philosophy text */}
          <div>
            <p className="text-sm font-medium text-primary mb-3 tracking-wider uppercase">Philosophy</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-balance">
              Building systems that scale, integrations that last
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                With over a decade of experience in enterprise integration and fullstack development, 
                I specialize in creating robust, scalable architectures that connect complex systems seamlessly.
              </p>
              <p>
                My approach combines deep technical expertise with a focus on clean, maintainable code. 
                Every integration is designed for reliability, every architecture built for growth.
              </p>
              <p className="text-foreground font-medium">
                {`"The best systems are invisible — they just work."`}
              </p>
            </div>
          </div>

          {/* Metrics grid */}
          <div className="grid grid-cols-2 gap-6">
            {metrics.map((metric, index) => (
              <div
                key={metric.label}
                className="relative p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm group hover:border-primary/30 transition-colors"
              >
                {/* Background accent */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                    <AnimatedNumber value={metric.value} suffix={metric.suffix} />
                  </div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
