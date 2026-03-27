"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { IndianRupee, BarChart3, PieChart, Home, User, ArrowDown, ArrowUp, Repeat, Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const routes = [
    {
      href: "/",
      label: "Home",
      icon: Home,
      active: pathname === "/",
    },
    {
      href: "/expenses",
      label: "Expenses",
      icon: ArrowUp,
      active: pathname === "/expenses",
    },
    {
      href: "/income",
      label: "Income",
      icon: ArrowDown,
      active: pathname === "/income",
    },
    {
      href: "/subscriptions",
      label: "Subscriptions",
      icon: Repeat,
      active: pathname === "/subscriptions",
    },
    {
      href: "/categories",
      label: "Categories",
      icon: PieChart,
      active: pathname === "/categories",
    },
    {
      href: "/forecast",
      label: "AI Forecast",
      icon: BarChart3,
      active: pathname === "/forecast",
    },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-1.5 rounded-full">
              <IndianRupee className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold hidden sm:inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
              Expense Tracker
            </span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden ml-auto"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-1 md:space-x-2 overflow-x-auto ml-4">
          {routes.map((route) => (
            <Button
              key={route.href}
              variant={route.active ? "default" : "ghost"}
              size="sm"
              className={cn(
                "h-8",
                route.active
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                  : "hover:bg-indigo-50",
              )}
              asChild
            >
              <Link href={route.href}>
                <route.icon className="h-4 w-4 mr-2" />
                {route.label}
              </Link>
            </Button>
          ))}
        </nav>

        <div className="ml-auto hidden md:flex items-center space-x-2">
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-indigo-50">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t">
          <div className="container py-3 grid grid-cols-2 gap-2">
            {routes.map((route) => (
              <Button
                key={route.href}
                variant={route.active ? "default" : "outline"}
                size="sm"
                className={cn(
                  "h-10 justify-start",
                  route.active
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                    : "hover:bg-indigo-50 border-indigo-200",
                )}
                asChild
                onClick={() => setMobileMenuOpen(false)}
              >
                <Link href={route.href}>
                  <route.icon className="h-4 w-4 mr-2" />
                  {route.label}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
