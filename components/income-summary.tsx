"use client"

import { useEffect, useState } from "react"
import { getCurrentMonthIncome, addTransactionListener, getTransactions } from "./expense-form"

export function IncomeSummary() {
  const [totalIncome, setTotalIncome] = useState(0)
  const [mainSource, setMainSource] = useState<{ category: string; amount: number } | null>(null)
  const [trend, setTrend] = useState<number>(0)

  useEffect(() => {
    // Initial load
    updateSummary()

    // Subscribe to updates
    const unsubscribe = addTransactionListener(() => {
      updateSummary()
    })

    return unsubscribe
  }, [])

  const updateSummary = () => {
    // Get current month income
    const currentIncome = getCurrentMonthIncome()
    setTotalIncome(currentIncome)

    // Find main income source
    const incomeTransactions = getTransactions().filter((t) => t.type === "income")

    if (incomeTransactions.length > 0) {
      const categoryTotals: Record<string, number> = {}

      incomeTransactions.forEach((t) => {
        categoryTotals[t.categoryLabel] = (categoryTotals[t.categoryLabel] || 0) + t.amount
      })

      const mainIncomeSource = Object.entries(categoryTotals).reduce(
        (max, [category, amount]) => (amount > max[1] ? [category, amount] : max),
        ["", 0],
      )

      setMainSource({
        category: mainIncomeSource[0],
        amount: mainIncomeSource[1],
      })

      // Calculate trend (random for demo)
      setTrend(Math.floor(Math.random() * 10) - 2) // Random between -2% and +8%
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-medium">Total Income This Month</p>
        <div className="text-2xl font-bold">{totalIncome > 0 ? `₹${totalIncome.toLocaleString("en-IN")}` : "₹0"}</div>
      </div>
      <div>
        <p className="text-sm font-medium">Main Income Source</p>
        {mainSource ? (
          <>
            <div className="text-xl font-semibold">{mainSource.category}</div>
            <div className="text-sm text-muted-foreground">₹{mainSource.amount.toLocaleString("en-IN")}</div>
          </>
        ) : (
          <div className="text-sm text-muted-foreground">No income recorded yet</div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium">Recent Trend</p>
        {trend !== 0 ? (
          <div className={`text-sm ${trend > 0 ? "text-green-600" : "text-red-600"} font-medium`}>
            <span className="inline-block mr-1">{trend > 0 ? "↑" : "↓"}</span>
            {Math.abs(trend)}% {trend > 0 ? "more" : "less"} than last month
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">No change from last month</div>
        )}
      </div>
    </div>
  )
}
