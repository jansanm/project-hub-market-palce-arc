"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Trash2 } from "lucide-react"
import { useState, useEffect } from "react"

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCartItems(cart)

    // Calculate total
    const cartTotal = cart.reduce((sum: number, item: any) => {
      const budget = Number.parseInt(item.budget.replace(/[$,]/g, ""))
      return sum + budget
    }, 0)
    setTotal(cartTotal)
  }, [])

  const handleRemoveItem = (id: number) => {
    const updatedCart = cartItems.filter((item) => item.id !== id)
    setCartItems(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))

    // Recalculate total
    const newTotal = updatedCart.reduce((sum: number, item: any) => {
      const budget = Number.parseInt(item.budget.replace(/[$,]/g, ""))
      return sum + budget
    }, 0)
    setTotal(newTotal)

    // Trigger storage event for header update
    window.dispatchEvent(new Event("storage"))
  }

  const handleCheckout = () => {
    alert(`Proceeding to checkout with ${cartItems.length} project(s) totaling $${total}`)
    // In a real app, this would redirect to a payment gateway
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-2">Shopping Cart</h1>
            <p className="text-lg text-muted-foreground">Review your selected projects before checkout.</p>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            {cartItems.length > 0 ? (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-card border border-border rounded-lg p-6 flex items-center justify-between"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.type.toUpperCase()}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="text-xl font-bold text-primary">{item.budget}</span>
                      <button
                        className="text-destructive hover:bg-destructive/10 p-2 rounded"
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="bg-card border border-border rounded-lg p-6 mt-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold text-foreground">Total:</span>
                    <span className="text-3xl font-bold text-primary">${total}</span>
                  </div>
                  <Button className="w-full mb-3" onClick={handleCheckout}>
                    Proceed to Checkout
                  </Button>
                  <Link href="/projects">
                    <Button variant="outline" className="w-full bg-transparent">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-6">Your cart is empty</p>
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
