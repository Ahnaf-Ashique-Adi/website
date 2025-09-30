"use client"

import { useEffect, useState } from "react"
import { CliNavbar } from "@/components/cli-navbar"
import { ThreeBackground } from "@/components/three-background"
import { Mail, Github, Send, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PortfolioData {
  owner: {
    name: string
    email: string
    github: string
  }
}

export default function ContactPage() {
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

      <main className="relative z-10 container mx-auto px-4 pt-24 pb-16 max-w-4xl">
        {/* Terminal prompt */}
        <div className="mb-8 text-sm text-muted-foreground">
          <span className="text-primary">user@portfolio</span>
          <span>:</span>
          <span className="text-accent">~/contact</span>
          <span>$</span>
          <span className="ml-2">./connect.sh</span>
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
              <span className="text-accent">&gt;</span> Establish Connection
            </h1>
            <p className="text-muted-foreground text-lg">
              Interested in collaboration, have a project idea, or just want to connect? Feel free to reach out through
              any of these channels.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-border rounded-lg p-6 bg-card/50 hover:border-primary/50 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2">Email</h3>
                  <p className="text-sm text-muted-foreground mb-4">Send me a direct message</p>
                  <Button asChild className="font-mono w-full">
                    <a href={`mailto:${data.owner.email}`}>
                      <Send className="mr-2 h-4 w-4" />
                      {data.owner.email}
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-6 bg-card/50 hover:border-primary/50 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                  <Github className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2">GitHub</h3>
                  <p className="text-sm text-muted-foreground mb-4">Check out my code and projects</p>
                  <Button asChild variant="outline" className="font-mono w-full bg-transparent">
                    <a href={data.owner.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View Profile
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Terminal-style contact info */}
          <div className="border border-border rounded-lg p-6 bg-card/50 font-mono text-sm">
            <div className="flex items-center gap-2 mb-4 text-primary">
              <Terminal className="h-4 w-4" />
              <span>contact_info.json</span>
            </div>
            <pre className="text-muted-foreground">
              {JSON.stringify(
                {
                  name: data.owner.name,
                  email: data.owner.email,
                  github: data.owner.github,
                  status: "available_for_opportunities",
                  response_time: "24-48 hours",
                },
                null,
                2,
              )}
            </pre>
          </div>

          {/* Footer note */}
          <div className="text-center pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="text-accent">$</span> Looking forward to hearing from you!
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
