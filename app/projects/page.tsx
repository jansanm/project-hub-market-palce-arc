"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Clock, DollarSign } from "lucide-react"
import { useState } from "react"

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    type: "java",
    description: "Build a full-featured e-commerce platform with Java Spring Boot",
    budget: "$2,500",
    timeline: "4 weeks",
    status: "Open",
  },
  {
    id: 2,
    title: "Data Analysis Dashboard",
    type: "python",
    description: "Create a Python-based dashboard for analyzing sales data",
    budget: "$1,800",
    timeline: "3 weeks",
    status: "Open",
  },
  {
    id: 3,
    title: "CI/CD Pipeline Setup",
    type: "devops",
    description: "Set up automated CI/CD pipeline using Docker and Kubernetes",
    budget: "$3,000",
    timeline: "2 weeks",
    status: "Open",
  },
  {
    id: 4,
    title: "Game Development",
    type: "gaming",
    description: "Develop a 2D platformer game with engaging gameplay",
    budget: "$4,000",
    timeline: "6 weeks",
    status: "Open",
  },
  {
    id: 5,
    title: "System Optimization",
    type: "c",
    description: "Optimize existing C codebase for better performance",
    budget: "$2,000",
    timeline: "3 weeks",
    status: "Open",
  },
  {
    id: 6,
    title: "Graphics Engine",
    type: "cpp",
    description: "Build a high-performance graphics rendering engine in C++",
    budget: "$5,000",
    timeline: "8 weeks",
    status: "Open",
  },
]

export default function ProjectsPage() {
  const [addedToCart, setAddedToCart] = useState<number | null>(null)

  const handleAddToCart = (project: (typeof projects)[0]) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")

    // Check if item already in cart
    const exists = cart.find((item: any) => item.id === project.id)
    if (!exists) {
      cart.push({
        id: project.id,
        title: project.title,
        type: project.type,
        budget: project.budget,
      })
      localStorage.setItem("cart", JSON.stringify(cart))

      // Show notification
      setAddedToCart(project.id)
      setTimeout(() => setAddedToCart(null), 2000)

      // Trigger storage event for header update
      window.dispatchEvent(new Event("storage"))
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Available Projects</h1>
            <p className="text-lg text-muted-foreground">
              Browse and apply for projects that match your skills and interests.
            </p>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition relative"
                >
                  {addedToCart === project.id && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-3 py-1 rounded-full animate-pulse">
                      Added to cart!
                    </div>
                  )}

                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      {project.type.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>

                  <div className="space-y-2 mb-6 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="w-4 h-4" />
                      <span>{project.budget}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{project.timeline}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 gap-2" onClick={() => handleAddToCart(project)}>
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
