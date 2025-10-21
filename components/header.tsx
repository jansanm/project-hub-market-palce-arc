"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, ShoppingCart, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [cartCount, setCartCount] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    if (user) {
      setCurrentUser(JSON.parse(user))
    }

    const cart = localStorage.getItem("cart")
    if (cart) {
      setCartCount(JSON.parse(cart).length)
    }

    // Listen for storage changes
    const handleStorageChange = () => {
      const updatedUser = localStorage.getItem("currentUser")
      if (updatedUser) {
        setCurrentUser(JSON.parse(updatedUser))
      }
      const updatedCart = localStorage.getItem("cart")
      if (updatedCart) {
        setCartCount(JSON.parse(updatedCart).length)
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    setCurrentUser(null)
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">ProjectHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary transition">
              Services
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>
            <Link href="/reviews" className="text-foreground hover:text-primary transition">
              Reviews
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition">
              Contact
            </Link>
            {currentUser && (
              <Link href="/dashboard" className="text-foreground hover:text-primary transition">
                Dashboard
              </Link>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-foreground hover:text-primary transition" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-foreground hidden sm:inline">{currentUser.name}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="hidden sm:flex items-center gap-2 bg-transparent"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button size="sm" className="hidden sm:block">
                  Login
                </Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button onClick={toggleMenu} className="md:hidden text-foreground">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
              Home
            </Link>
            <Link href="/services" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
              Services
            </Link>
            <Link href="/about" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
              About
            </Link>
            <Link href="/reviews" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
              Reviews
            </Link>
            <Link href="/contact" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
              Contact
            </Link>
            {currentUser && (
              <>
                <Link href="/dashboard" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-foreground hover:bg-secondary rounded"
                >
                  Logout
                </button>
              </>
            )}
            {!currentUser && (
              <Link href="/login" className="block px-4 py-2">
                <Button className="w-full">Login</Button>
              </Link>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}
