"use client"

import { useState, useEffect } from "react"
import {
  ArrowDown,
  ArrowUp,
  ShoppingCart,
  Utensils,
  Car,
  Home,
  Film,
  ShoppingBag,
  Heart,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { getTransactions, addTransactionListener, type Transaction } from "./expense-form"
import { loadCategories, type CustomCategory } from "./custom-category-manager"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function CategoryBreakdown() {
  const [selectedTab, setSelectedTab] = useState("overview")
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [categories, setCategories] = useState<CustomCategory[]>([])
  const [timeRange, setTimeRange] = useState("month")
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})
  const [transactionType, setTransactionType] = useState<"all" | "expense" | "income">("expense")

  useEffect(() => {
    // Only run on client-side
    if (typeof window !== "undefined") {
      // Load transactions and categories
      setTransactions(getTransactions())
      setCategories(loadCategories())

      // Subscribe to transaction updates
      const unsubscribe = addTransactionListener(() => {
        setTransactions(getTransactions())
      })

      return unsubscribe
    }
  }, [])

  // Filter transactions based on time range
  const getFilteredTransactions = () => {
    const now = new Date()
    const currentDay = now.getDate()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    return transactions.filter((transaction) => {
      // Filter by transaction type
      if (transactionType !== "all" && transaction.type !== transactionType) {
        return false
      }

      // Filter by search query
      if (
        searchQuery &&
        !transaction.merchant.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !transaction.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !transaction.description.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false
      }

      // Filter by time range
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

  const filteredTransactions = getFilteredTransactions()

  // Group transactions by category
  const getCategoryData = () => {
    const categoryTotals: Record<
      string,
      {
        amount: number
        percentage: number
        transactions: Transaction[]
        color: string
      }
    > = {}

    // Calculate total amount
    const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.amount, 0)

    // Group by category
    filteredTransactions.forEach((transaction) => {
      const categoryId = transaction.category
      const category = categories.find((c) => c.id === categoryId)

      if (!categoryTotals[transaction.categoryLabel]) {
        categoryTotals[transaction.categoryLabel] = {
          amount: 0,
          percentage: 0,
          transactions: [],
          color: category?.color || "#8884d8",
        }
      }

      categoryTotals[transaction.categoryLabel].amount += transaction.amount
      categoryTotals[transaction.categoryLabel].transactions.push(transaction)
    })

    // Calculate percentages
    Object.keys(categoryTotals).forEach((category) => {
      categoryTotals[category].percentage = totalAmount > 0 ? (categoryTotals[category].amount / totalAmount) * 100 : 0
    })

    // Convert to array and sort by amount
    return Object.entries(categoryTotals)
      .map(([name, data]) => ({
        name,
        ...data,
      }))
      .sort((a, b) => b.amount - a.amount)
  }

  const categoryData = getCategoryData()

  const toggleCategoryExpansion = (category: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }))
  }

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "groceries":
        return <ShoppingCart className="h-4 w-4" />
      case "dining out":
        return <Utensils className="h-4 w-4" />
      case "transportation":
        return <Car className="h-4 w-4" />
      case "utilities & bills":
      case "utilities":
        return <Home className="h-4 w-4" />
      case "entertainment":
        return <Film className="h-4 w-4" />
      case "shopping":
        return <ShoppingBag className="h-4 w-4" />
      case "healthcare":
        return <Heart className="h-4 w-4" />
      default:
        return <ShoppingBag className="h-4 w-4" />
    }
  }

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case "upi":
        return "UPI"
      case "credit":
        return "Credit Card"
      case "debit":
        return "Debit Card"
      case "netbanking":
        return "Net Banking"
      case "cash":
        return "Cash"
      default:
        return "Other"
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search categories or transactions..."
            className="pl-8 w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Tabs
            value={transactionType}
            onValueChange={(value) => setTransactionType(value as "all" | "expense" | "income")}
          >
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="expense" className="flex items-center gap-1">
                <ArrowUp className="h-3 w-3 text-red-500" />
                Expenses
              </TabsTrigger>
              <TabsTrigger value="income" className="flex items-center gap-1">
                <ArrowDown className="h-3 w-3 text-green-500" />
                Income
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[130px]">
              <SelectValue placeholder="Time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="overview" onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {categoryData.length > 0 ? (
            categoryData.map((category) => (
              <Collapsible
                key={category.name}
                open={expandedCategories[category.name]}
                onOpenChange={() => toggleCategoryExpansion(category.name)}
              >
                <div className="space-y-2">
                  <CollapsibleTrigger asChild>
                    <div className="flex justify-between items-center cursor-pointer hover:bg-slate-50 p-2 rounded-md">
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-8 w-8 rounded-full flex items-center justify-center`}
                          style={{ backgroundColor: category.color }}
                        >
                          {getCategoryIcon(category.name)}
                        </div>
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="font-medium">₹{category.amount.toLocaleString("en-IN")}</p>
                          <p className="text-xs text-muted-foreground">{category.percentage.toFixed(1)}% of total</p>
                        </div>
                        {expandedCategories[category.name] ? (
                          <ChevronUp className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </CollapsibleTrigger>
                  <Progress
                    value={category.percentage}
                    className="h-2"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <div
                      className="h-full"
                      style={{ backgroundColor: category.color, width: `${category.percentage}%` }}
                    />
                  </Progress>

                  <CollapsibleContent>
                    <div className="mt-2 pl-10 space-y-2">
                      <p className="text-sm font-medium">Recent Transactions</p>
                      <div className="space-y-2">
                        {category.transactions.slice(0, 3).map((transaction) => (
                          <Card key={transaction.id}>
                            <CardContent className="p-3">
                              <div className="flex justify-between items-center">
                                <div>
                                  <p className="font-medium">{transaction.merchant}</p>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">
                                      {format(transaction.date, "d MMM yyyy")}
                                    </span>
                                    <Badge variant="outline" className="text-xs">
                                      {getPaymentMethodLabel(transaction.paymentMethod)}
                                    </Badge>
                                  </div>
                                </div>
                                <p
                                  className={`font-medium ${transaction.type === "expense" ? "text-red-600" : "text-green-600"}`}
                                >
                                  {transaction.type === "expense" ? "-" : "+"}₹
                                  {transaction.amount.toLocaleString("en-IN")}
                                </p>
                              </div>
                              {transaction.description && (
                                <p className="text-xs text-muted-foreground mt-1">{transaction.description}</p>
                              )}
                            </CardContent>
                          </Card>
                        ))}

                        {category.transactions.length > 3 && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full text-xs"
                            onClick={() => {
                              setSelectedTab("transactions")
                              setSearchQuery(category.name)
                            }}
                          >
                            View all {category.transactions.length} transactions
                          </Button>
                        )}
                      </div>
                    </div>
                  </CollapsibleContent>
                </div>
              </Collapsible>
            ))
          ) : (
            <div className="text-center p-8">
              <p className="text-muted-foreground">No transactions found</p>
              <p className="text-sm text-muted-foreground mt-1">Try changing your filters or add some transactions</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <div className="rounded-md border">
            <div className="grid grid-cols-3 p-4 font-medium border-b">
              <div>Category</div>
              <div className="text-center">Amount</div>
              <div className="text-right">% of Total</div>
            </div>
            {categoryData.length > 0 ? (
              <>
                {categoryData.map((category) => (
                  <div
                    key={category.name}
                    className="grid grid-cols-3 p-4 border-b last:border-b-0 hover:bg-slate-50 cursor-pointer"
                    onClick={() => {
                      setSelectedTab("transactions")
                      setSearchQuery(category.name)
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-6 w-6 rounded-full flex items-center justify-center`}
                        style={{ backgroundColor: category.color }}
                      >
                        {getCategoryIcon(category.name)}
                      </div>
                      <span>{category.name}</span>
                    </div>
                    <div className="text-center">₹{category.amount.toLocaleString("en-IN")}</div>
                    <div className="text-right">{category.percentage.toFixed(1)}%</div>
                  </div>
                ))}
                <div className="grid grid-cols-3 p-4 font-medium bg-muted/50">
                  <div>Total</div>
                  <div className="text-center">
                    ₹{categoryData.reduce((sum, cat) => sum + cat.amount, 0).toLocaleString("en-IN")}
                  </div>
                  <div className="text-right">100%</div>
                </div>
              </>
            ) : (
              <div className="p-8 text-center">
                <p className="text-muted-foreground">No transactions found</p>
                <p className="text-sm text-muted-foreground mt-1">Try changing your filters or add some transactions</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <div className="rounded-md border">
            <div className="grid grid-cols-4 p-4 font-medium border-b">
              <div>Date & Merchant</div>
              <div>Category</div>
              <div>Description</div>
              <div className="text-right">Amount</div>
            </div>
            {filteredTransactions.length > 0 ? (
              filteredTransactions
                .filter((t) =>
                  searchQuery
                    ? t.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      t.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      t.description.toLowerCase().includes(searchQuery.toLowerCase())
                    : true,
                )
                .map((transaction) => (
                  <div key={transaction.id} className="grid grid-cols-4 p-4 border-b last:border-b-0 hover:bg-slate-50">
                    <div>
                      <p className="font-medium">{transaction.merchant}</p>
                      <p className="text-xs text-muted-foreground">{format(transaction.date, "d MMM yyyy")}</p>
                    </div>
                    <div>
                      <Badge variant="outline" className="flex items-center w-fit">
                        {getCategoryIcon(transaction.categoryLabel)}
                        <span className="ml-1">{transaction.categoryLabel}</span>
                      </Badge>
                    </div>
                    <div className="text-sm">
                      {transaction.description || <span className="text-muted-foreground">No description</span>}
                    </div>
                    <div
                      className={`text-right font-medium ${transaction.type === "expense" ? "text-red-600" : "text-green-600"}`}
                    >
                      {transaction.type === "expense" ? "-" : "+"}₹{transaction.amount.toLocaleString("en-IN")}
                    </div>
                  </div>
                ))
            ) : (
              <div className="p-8 text-center">
                <p className="text-muted-foreground">No transactions found</p>
                <p className="text-sm text-muted-foreground mt-1">Try changing your filters or add some transactions</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
