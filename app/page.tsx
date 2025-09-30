"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CliNavbar } from "@/components/cli-navbar"
import { ThreeBackground } from "@/components/three-background"
import { TypingText } from "@/components/typing-text"
import { Button } from "@/components/ui/button"
import { Terminal, ChevronRight } from "lucide-react"

interface PortfolioData {
  owner: {
    name: string
    bio: string
    roles: string[]
    email: string
    github: string
  }
}

export default function HomePage() {
  const [data, setData] = useState<PortfolioData | null>(null)
  const [showCommands, setShowCommands] = useState(false)

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Failed to load portfolio data:", err))
  }, [])

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Terminal className="h-6 w-6 text-primary animate-pulse" />
          <p className="font-mono text-primary">Initializing system...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen scanlines">
      <ThreeBackground />
      <CliNavbar />

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-6">
            {/* Terminal header */}
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <span className="text-primary">user@portfolio</span>
              <span>:</span>
              <span className="text-accent">~</span>
              <span>$</span>
            </div>

            <div className="font-mono text-primary text-xs md:text-sm leading-tight overflow-x-auto">
              <pre className="text-center">
                {`
 ██████╗ ██████╗ ██████╗ ███████╗    ██████╗ ██████╗ ███████╗ █████╗ ███╗   ███╗███████╗
██╔════╝██╔═══██╗██╔══██╗██╔════╝    ██╔══██╗██╔══██╗██╔════╝██╔══██╗████╗ ████║██╔════╝
██║     ██║   ██║██║  ██║█████╗      ██║  ██║██████╔╝█████╗  ███████║██╔████╔██║███████╗
██║     ██║   ██║██║  ██║██╔══╝      ██║  ██║██╔══██╗██╔══╝  ██╔══██║██║╚██╔╝██║╚════██║
╚██████╗╚██████╔╝██████╔╝███████╗    ██████╔╝██║  ██║███████╗██║  ██║██║ ╚═╝ ██║███████║
 ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝    ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝
`}
              </pre>
            </div>

            {/* Main intro */}
            <div className="space-y-4">
              <div className="text-lg">
                <span className="text-accent">$</span>{" "}
                <TypingText
                  text="cat welcome.txt"
                  delay={80}
                  onComplete={() => setTimeout(() => setShowCommands(true), 500)}
                />
              </div>

              {showCommands && (
                <div className="space-y-4 animate-in fade-in duration-500">
                  <div className="border-l-2 border-primary pl-4 space-y-2">
                    <h1 className="text-3xl md:text-5xl font-bold text-primary glitch">{data.owner.name}</h1>
                    <p className="text-lg text-muted-foreground">{data.owner.bio}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      <span className="text-accent">[ROLES]</span>
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {data.owner.roles.map((role, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm border border-border/50 rounded px-3 py-2 bg-card/50"
                        >
                          <ChevronRight className="h-3 w-3 text-primary" />
                          <span>{role}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4">
                    <Button asChild className="font-mono">
                      <Link href="/projects">
                        <Terminal className="mr-2 h-4 w-4" />
                        View Projects
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="font-mono bg-transparent">
                      <Link href="/about">About Me</Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
