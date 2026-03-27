"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { ArrowDown, ArrowUp, TrendingDown } from "lucide-react"
import {
  getCurrentMonthExpenses,
  getCurrentMonthIncome,
  getBiggestExpenseCategory,
  addTransactionListener,
} from "./expense-form"

export function ExpenseSummary() {
  const [totalSpent, setTotalSpent] = useState(0)
  const [totalIncome, setTotalIncome] = useState(0)
  const [biggestCategory, setBiggestCategory] = useState<{ category: string; amount: number } | null>(null)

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
    setTotalSpent(getCurrentMonthExpenses())
    setTotalIncome(getCurrentMonthIncome())
    setBiggestCategory(getBiggestExpenseCategory())
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-medium">Total Spent This Month</p>
        <div className="text-2xl font-bold">{totalSpent > 0 ? `₹${totalSpent.toLocaleString("en-IN")}` : "₹0"}</div>
        {totalSpent > 0 && (
          <div className="flex items-center mt-1 text-sm">
            <TrendingDown className="h-4 w-4 mr-1 text-green-500" />
            <span className="text-green-500 font-medium">Track your spending</span>
          </div>
        )}
      </div>

      <div>
        <p className="text-sm font-medium">Biggest Category</p>
        {biggestCategory ? (
          <>
            <div className="text-xl font-semibold">{biggestCategory.category}</div>
            <div className="text-sm text-muted-foreground">₹{biggestCategory.amount.toLocaleString("en-IN")}</div>
          </>
        ) : (
          <div className="text-sm text-muted-foreground">No expenses yet</div>
        )}
      </div>

      <div className="pt-2 border-t">
        <p className="text-sm font-medium mb-2">Quick Stats</p>
        <div className="grid grid-cols-2 gap-2">
          <Card className="p-2">
            <div className="flex items-center gap-1">
              <ArrowDown className="h-4 w-4 text-green-500" />
              <span className="text-xs">Income</span>
            </div>
            <div className="font-medium">{totalIncome > 0 ? `₹${totalIncome.toLocaleString("en-IN")}` : "₹0"}</div>
          </Card>
          <Card className="p-2">
            <div className="flex items-center gap-1">
              <ArrowUp className="h-4 w-4 text-red-500" />
              <span className="text-xs">Expenses</span>
            </div>
            <div className="font-medium">{totalSpent > 0 ? `₹${totalSpent.toLocaleString("en-IN")}` : "₹0"}</div>
          </Card>
        </div>
      </div>
    </div>
  )
}
