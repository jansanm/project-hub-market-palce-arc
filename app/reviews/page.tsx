"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Star } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Student",
    rating: 5,
    text: "ProjectHub made it so easy to post my project and get it completed. The developers were professional and delivered on time!",
    avatar: "👩‍💼",
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "Freelancer",
    rating: 5,
    text: "Great platform to find interesting projects. The real-time tracking feature is incredibly useful for staying updated.",
    avatar: "👨‍💻",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Employee",
    rating: 4,
    text: "Found some amazing side projects here. The community is supportive and the payment process is smooth.",
    avatar: "👩‍🔬",
  },
  {
    id: 4,
    name: "Alex Kumar",
    role: "Developer",
    rating: 5,
    text: "The variety of projects across different tech stacks is impressive. Highly recommend for anyone looking to expand their portfolio.",
    avatar: "👨‍🎓",
  },
]

export default function ReviewsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Client Reviews</h1>
            <p className="text-lg text-muted-foreground">
              See what our community members have to say about ProjectHub.
            </p>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {reviews.map((review) => (
                <div key={review.id} className="bg-card border border-border rounded-lg p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{review.avatar}</div>
                    <div>
                      <h3 className="font-semibold text-foreground">{review.name}</h3>
                      <p className="text-sm text-muted-foreground">{review.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground">{review.text}</p>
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
