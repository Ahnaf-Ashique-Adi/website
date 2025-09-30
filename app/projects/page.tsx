"use client"

import { useEffect, useState } from "react"
import { CliNavbar } from "@/components/cli-navbar"
import { ThreeBackground } from "@/components/three-background"
import { ExternalLink, Github, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface Project {
  name: string
  repo_url: string
  description: string
  languages: string[]
  language_percent?: Record<string, number>
  license?: string
  visibility?: string
  homepage?: string
}

interface PortfolioData {
  projects: Project[]
}

const projectImageMap: Record<string, string> = {
  "BUET-CSE-GAMEJAM-2024": "/project-images/buet-gamejam.jpg",
  CypherCore: "/project-images/cyphercore.jpg",
  "by-te-cra-fts": "/project-images/hackintosh.jpg",
  "byte-crafts-fix": "/project-images/hackintosh.jpg",
  "Memento-Mortis_Demo_Build_1": "/project-images/memento-mortis.jpg",
  NasaSpaceAppsChallenge2024: "/project-images/nasa-space-apps.jpg",
  "ARCUS-": "/project-images/research-paper.jpg",
}

export default function ProjectsPage() {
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

      <main className="relative z-10 container mx-auto px-4 pt-24 pb-16 max-w-6xl">
        {/* Terminal prompt */}
        <div className="mb-8 text-sm text-muted-foreground">
          <span className="text-primary">user@portfolio</span>
          <span>:</span>
          <span className="text-accent">~/projects</span>
          <span>$</span>
          <span className="ml-2">ls -la</span>
        </div>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            <span className="text-accent">&gt;</span> Projects Archive
          </h1>
          <p className="text-muted-foreground">
            A collection of experiments, prototypes, and production-ready applications. Each project represents a unique
            challenge solved through code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.projects.map((project, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden bg-card/50 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="relative h-48 bg-secondary/30 overflow-hidden">
                <Image
                  src={
                    projectImageMap[project.name] ||
                    `/.jpg?height=300&width=600&query=${encodeURIComponent(project.name + " project screenshot") || "/placeholder.svg"}`
                  }
                  alt={project.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold mb-2 text-primary group-hover:text-accent transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                </div>

                {/* Languages */}
                <div className="flex flex-wrap gap-2">
                  {project.languages.map((lang, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded bg-secondary/50 border border-border/50 text-muted-foreground"
                    >
                      {lang}
                    </span>
                  ))}
                </div>

                {/* Language percentages */}
                {project.language_percent && (
                  <div className="space-y-2">
                    <div className="flex h-2 rounded-full overflow-hidden bg-secondary">
                      {Object.entries(project.language_percent).map(([lang, percent], i) => (
                        <div
                          key={i}
                          className="bg-primary"
                          style={{ width: `${percent}%` }}
                          title={`${lang}: ${percent}%`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button asChild size="sm" variant="outline" className="font-mono flex-1 bg-transparent">
                    <a href={project.repo_url} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  {project.homepage && (
                    <Button asChild size="sm" variant="outline" className="font-mono flex-1 bg-transparent">
                      <a href={project.homepage} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                  )}
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border/50">
                  {project.license && (
                    <div className="flex items-center gap-1">
                      <Code2 className="h-3 w-3" />
                      <span>{project.license}</span>
                    </div>
                  )}
                  {project.visibility && (
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span>{project.visibility}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
