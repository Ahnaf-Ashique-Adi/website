"use client"

import { useEffect, useState } from "react"
import { CliNavbar } from "@/components/cli-navbar"
import { ThreeBackground } from "@/components/three-background"
import { User, Mail, Github, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface PortfolioData {
  owner: {
    name: string
    bio: string
    roles: string[]
    email: string
    github: string
  }
}

export default function AboutPage() {
  const [data, setData] = useState<PortfolioData | null>(null)

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Failed to load portfolio data:", err))
  }, [])

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-mono text-primary">Loading...</p>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen scanlines">
      <ThreeBackground />
      <CliNavbar />

      <main className="relative z-10 container mx-auto px-4 pt-24 pb-16 max-w-5xl">
        {/* Terminal prompt */}
        <div className="mb-8 text-sm text-muted-foreground">
          <span className="text-primary">user@portfolio</span>
          <span>:</span>
          <span className="text-accent">~/about</span>
          <span>$</span>
          <span className="ml-2">cat profile.md</span>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Profile Image Section */}
          <div className="md:col-span-1">
            <div className="border border-border rounded-lg p-4 bg-card/50 space-y-4">
              <div className="aspect-square relative rounded-lg overflow-hidden border-2 border-primary/20">
                <Image src="/ahnaf-profile.png" alt={data.owner.name} fill className="object-cover" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-bold text-primary">{data.owner.name}</h2>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>Dhaka, Bangladesh</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>Brac University</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border space-y-2">
                <Button asChild variant="outline" className="w-full font-mono bg-transparent" size="sm">
                  <a href={`mailto:${data.owner.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Email
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full font-mono bg-transparent" size="sm">
                  <a href={data.owner.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div className="md:col-span-2 space-y-6">
            <div className="border border-border rounded-lg p-6 bg-card/50">
              <h3 className="text-2xl font-bold mb-4 text-primary">
                <span className="text-accent">#</span> About Me
              </h3>
              <p className="text-muted-foreground leading-relaxed">{data.owner.bio}</p>
            </div>

            <div className="border border-border rounded-lg p-6 bg-card/50">
              <h3 className="text-2xl font-bold mb-4 text-primary">
                <span className="text-accent">#</span> Expertise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.owner.roles.map((role, index) => (
                  <div
                    key={index}
                    className="border border-border/50 rounded-lg p-4 bg-secondary/30 hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-primary mt-1">▸</span>
                      <span className="text-sm">{role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-border rounded-lg p-6 bg-card/50">
              <h3 className="text-2xl font-bold mb-4 text-primary">
                <span className="text-accent">#</span> Philosophy
              </h3>
              <blockquote className="border-l-2 border-primary pl-4 italic text-muted-foreground">
                "Every line of code is an experiment. Every bug is a discovery. Every solution is a breakthrough. I
                believe in continuous learning, pushing boundaries, and turning complex problems into elegant
                solutions."
              </blockquote>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
