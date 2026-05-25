import { HeroSection } from "@/components/hero-section"
import { TechEcosystem } from "@/components/tech-ecosystem"
import { FeaturedProjects } from "@/components/featured-projects"
import { AboutMetrics } from "@/components/about-metrics"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <TechEcosystem />
      <FeaturedProjects />
      <AboutMetrics />
      <ContactSection />
      
      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with Next.js, Tailwind CSS & passion
          </p>
        </div>
      </footer>
    </main>
  )
}
