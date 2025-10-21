"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About ProjectHub</h1>
            <p className="text-lg text-muted-foreground">
              Connecting talented developers with meaningful projects since 2024.
            </p>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                ProjectHub is dedicated to creating a seamless platform where students, employees, and freelancers can
                post their projects and connect with talented developers. We believe in empowering individuals to
                showcase their skills and build meaningful professional relationships.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Why We Started</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We recognized a gap in the market for a dedicated platform that caters to diverse project needs across
                multiple technology stacks. Whether you're a student working on your first project, an employee looking
                for side gigs, or a freelancer seeking new opportunities, ProjectHub is your go-to platform.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">What We Offer</h2>
              <ul className="space-y-3 text-lg text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Easy project posting and management</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Real-time project tracking and updates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Support for multiple technology stacks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Secure payment and transaction handling</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Community reviews and ratings</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
