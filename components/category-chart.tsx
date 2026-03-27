"use client"

import { useState, useEffect } from "react"
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getTransactions, addTransactionListener, type Transaction } from "./expense-form"
import { loadCategories } from "./custom-category-manager"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function CategoryChart() {
  const [timeRange, setTimeRange] = useState("month")
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [transactionType, setTransactionType] = useState<"expense" | "income">("expense")
  const [categoryData, setCategoryData] = useState<Array<{ name: string; value: number; color: string }>>([])

  useEffect(() => {
    // Only run on client-side
    if (typeof window !== "undefined") {
      // Load initial transactions
      setTransactions(getTransactions())

      // Subscribe to transaction updates
      const unsubscribe = addTransactionListener(() => {
        setTransactions(getTransactions())
      })

      return unsubscribe
    }
  }, [])

  useEffect(() => {
    updateCategoryData()
  }, [transactions, timeRange, transactionType])

  const updateCategoryData = () => {
    const categories = loadCategories()
    const filteredTransactions = filterTransactionsByTimeRange(transactions).filter((t) => t.type === transactionType)

    // Group transactions by category
    const categoryTotals: Record<string, number> = {}

    filteredTransactions.forEach((transaction) => {
      if (!categoryTotals[transaction.categoryLabel]) {
        categoryTotals[transaction.categoryLabel] = 0
      }
      categoryTotals[transaction.categoryLabel] += transaction.amount
    })

    // Convert to array format for chart
    const chartData = Object.entries(categoryTotals)
      .map(([name, value]) => {
        const category = categories.find((c) => c.name === name)
        return {
          name,
          value,
          color: category?.color || "#8884d8",
        }
      })
      .sort((a, b) => b.value - a.value)

    setCategoryData(chartData)
  }

  const filterTransactionsByTimeRange = (transactions: Transaction[]) => {
    const now = new Date()
    const currentDay = now.getDate()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    return transactions.filter((transaction) => {
      const transactionDate = transaction.date

      switch (timeRange) {
        case "week":
          // Last 7 days
          const weekAgo = new Date()
          weekAgo.setDate(currentDay - 7)
          return transactionDate >= weekAgo
        case "month":
          // Current month
          return transactionDate.getMonth() === currentMonth && transactionDate.getFullYear() === currentYear
        case "quarter":
          // Last 3 months
          const quarterAgo = new Date()
          quarterAgo.setMonth(currentMonth - 3)
          return transactionDate >= quarterAgo
        case "year":
          // Current year
          return transactionDate.getFullYear() === currentYear
        default:
          return true
      }
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Tabs value={transactionType} onValueChange={(value) => setTransactionType(value as "expense" | "income")}>
          <TabsList>
            <TabsTrigger value="expense">Expenses</TabsTrigger>
            <TabsTrigger value="income">Income</TabsTrigger>
          </TabsList>
        </Tabs>

        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="quarter">This Quarter</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="h-[300px]">
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`₹${(value as number).toLocaleString("en-IN")}`, "Amount"]} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-muted-foreground">No data available for the selected time range</p>
          </div>
        )}
      </div>
    </div>
  )
}
