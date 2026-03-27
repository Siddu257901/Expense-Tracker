"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Repeat } from "lucide-react"
import { loadSubscriptions } from "./subscriptions"

export function SubscriptionSummary() {
  const [totalMonthly, setTotalMonthly] = useState(0)
  const [nextBilling, setNextBilling] = useState<{ name: string; date: Date } | null>(null)

  useEffect(() => {
    // Load subscriptions
    const subscriptions = loadSubscriptions()

    // Calculate total monthly cost
    const total = subscriptions.reduce((sum, sub) => sum + sub.amount, 0)
    setTotalMonthly(total)

    // Find next upcoming billing
    if (subscriptions.length > 0) {
      const today = new Date()
      const currentDay = today.getDate()
      const currentMonth = today.getMonth()
      const currentYear = today.getFullYear()

      // Find subscriptions that bill later this month
      const upcomingBillings = subscriptions
        .filter((sub) => sub.billingDate.getDate() > currentDay)
        .map((sub) => ({
          name: sub.name,
          date: new Date(currentYear, currentMonth, sub.billingDate.getDate()),
        }))
        .sort((a, b) => a.date.getTime() - b.date.getTime())

      // If no upcoming billings this month, find the earliest next month
      if (upcomingBillings.length === 0) {
        const nextMonthBillings = subscriptions
          .map((sub) => ({
            name: sub.name,
            date: new Date(currentYear, currentMonth + 1, sub.billingDate.getDate()),
          }))
          .sort((a, b) => a.date.getTime() - b.date.getTime())

        if (nextMonthBillings.length > 0) {
          setNextBilling(nextMonthBillings[0])
        }
      } else {
        setNextBilling(upcomingBillings[0])
      }
    }
  }, [])

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-medium">Monthly Subscriptions</p>
        <div className="text-2xl font-bold">{totalMonthly > 0 ? `₹${totalMonthly.toLocaleString("en-IN")}` : "₹0"}</div>
      </div>

      {nextBilling && (
        <div>
          <p className="text-sm font-medium">Next Billing</p>
          <div className="flex items-center gap-2">
            <div className="text-base font-semibold">{nextBilling.name}</div>
            <div className="text-sm text-muted-foreground">
              {nextBilling.date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            </div>
          </div>
        </div>
      )}

      <div className="pt-2 border-t">
        <p className="text-sm font-medium mb-2">Quick Stats</p>
        <div className="grid grid-cols-1 gap-2">
          <Card className="p-2">
            <div className="flex items-center gap-1">
              <Repeat className="h-4 w-4 text-indigo-500" />
              <span className="text-xs">Active Subscriptions</span>
            </div>
            <div className="font-medium">{loadSubscriptions().length}</div>
          </Card>
        </div>
      </div>
    </div>
  )
}
