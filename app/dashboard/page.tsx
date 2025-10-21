"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, AlertCircle, ChevronRight } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    type: "Java",
    status: "In Progress",
    progress: 65,
    dueDate: "2025-11-15",
    budget: "$2,500",
    milestones: [
      { name: "Backend Setup", completed: true },
      { name: "Database Design", completed: true },
      { name: "API Development", completed: false },
      { name: "Testing & Deployment", completed: false },
    ],
    updates: [
      { date: "2025-10-20", message: "Backend setup completed successfully" },
      { date: "2025-10-18", message: "Database schema approved" },
    ],
  },
  {
    id: 2,
    title: "Data Analysis Dashboard",
    type: "Python",
    status: "In Progress",
    progress: 45,
    dueDate: "2025-11-01",
    budget: "$1,800",
    milestones: [
      { name: "Data Collection", completed: true },
      { name: "Analysis Logic", completed: false },
      { name: "UI Design", completed: false },
      { name: "Deployment", completed: false },
    ],
    updates: [{ date: "2025-10-19", message: "Data collection phase completed" }],
  },
  {
    id: 3,
    title: "CI/CD Pipeline Setup",
    type: "DevOps",
    status: "Completed",
    progress: 100,
    dueDate: "2025-10-15",
    budget: "$3,000",
    milestones: [
      { name: "Infrastructure Setup", completed: true },
      { name: "Pipeline Configuration", completed: true },
      { name: "Testing", completed: true },
      { name: "Documentation", completed: true },
    ],
    updates: [{ date: "2025-10-15", message: "Project completed and deployed to production" }],
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "Completed":
      return "bg-green-500/10 text-green-700"
    case "In Progress":
      return "bg-blue-500/10 text-blue-700"
    case "On Hold":
      return "bg-yellow-500/10 text-yellow-700"
    default:
      return "bg-gray-500/10 text-gray-700"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Completed":
      return <CheckCircle2 className="w-4 h-4" />
    case "In Progress":
      return <Clock className="w-4 h-4" />
    case "On Hold":
      return <AlertCircle className="w-4 h-4" />
    default:
      return null
  }
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Project Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Track the progress of your projects in real-time with detailed milestones and updates.
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-8">
              {projects.map((project) => (
                <Card key={project.id} className="overflow-hidden hover:shadow-lg transition">
                  <div className="p-8">
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-2xl font-bold text-foreground">{project.title}</h2>
                          <Badge className={getStatusColor(project.status)}>
                            <span className="flex items-center gap-1">
                              {getStatusIcon(project.status)}
                              {project.status}
                            </span>
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {project.type} • Budget: {project.budget}
                        </p>
                      </div>
                      <Link href={`/projects/${project.id}`}>
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          View Details <ChevronRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>

                    {/* Progress Section */}
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-foreground">Overall Progress</span>
                        <span className="text-sm font-bold text-primary">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-2">
                        Due: {new Date(project.dueDate).toLocaleDateString()}
                      </p>
                    </div>

                    {/* Milestones */}
                    <div className="mb-8">
                      <h3 className="text-sm font-semibold text-foreground mb-4">Milestones</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {project.milestones.map((milestone, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg border border-border"
                          >
                            <div
                              className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                                milestone.completed ? "bg-green-500 text-white" : "bg-muted border-2 border-border"
                              }`}
                            >
                              {milestone.completed && <CheckCircle2 className="w-3 h-3" />}
                            </div>
                            <span className="text-sm text-foreground">{milestone.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent Updates */}
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-4">Recent Updates</h3>
                      <div className="space-y-3">
                        {project.updates.map((update, idx) => (
                          <div key={idx} className="flex gap-4 pb-3 border-b border-border last:border-0">
                            <div className="text-xs text-muted-foreground whitespace-nowrap pt-1">
                              {new Date(update.date).toLocaleDateString()}
                            </div>
                            <p className="text-sm text-foreground">{update.message}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {projects.length === 0 && (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-6">No projects yet</p>
                <Link href="/projects">
                  <Button>Browse Projects</Button>
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
