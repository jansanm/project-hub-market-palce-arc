"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Code2, Database, Gamepad2, Cpu } from "lucide-react"

const services = [
  {
    id: "java",
    name: "Java Projects",
    description: "Enterprise-level Java applications and backend systems",
    icon: Code2,
    color: "bg-blue-500/10 text-blue-600",
    projects: 24,
  },
  {
    id: "python",
    name: "Python Projects",
    description: "Data science, automation, and web development with Python",
    icon: Code2,
    color: "bg-yellow-500/10 text-yellow-600",
    projects: 18,
  },
  {
    id: "devops",
    name: "DevOps",
    description: "Infrastructure, CI/CD pipelines, and cloud deployment",
    icon: Database,
    color: "bg-orange-500/10 text-orange-600",
    projects: 15,
  },
  {
    id: "c",
    name: "C Programming",
    description: "System programming and performance-critical applications",
    icon: Cpu,
    color: "bg-purple-500/10 text-purple-600",
    projects: 12,
  },
  {
    id: "cpp",
    name: "C++ Projects",
    description: "Advanced systems and high-performance computing",
    icon: Cpu,
    color: "bg-red-500/10 text-red-600",
    projects: 14,
  },
  {
    id: "gaming",
    name: "Gaming",
    description: "Game development and interactive experiences",
    icon: Gamepad2,
    color: "bg-green-500/10 text-green-600",
    projects: 22,
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Services</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Browse projects across multiple technology stacks and find the perfect opportunity for your skills.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <div
                    key={service.id}
                    className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition"
                  >
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${service.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{service.name}</h3>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">{service.projects} Active Projects</span>
                      <Link href={`/projects?type=${service.id}`}>
                        <Button size="sm">View Projects</Button>
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
