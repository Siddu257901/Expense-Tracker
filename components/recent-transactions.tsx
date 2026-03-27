"use client"

import { useState, useEffect } from "react"
import { ArrowDown, Film, IndianRupee, ShoppingBag, ShoppingCart, Utensils } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"
import { getTransactions, addTransactionListener, type Transaction } from "./expense-form"
import Link from "next/link"

export function RecentTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])

  useEffect(() => {
    // Initial load
    setTransactions(getTransactions())

    // Subscribe to updates
    const unsubscribe = addTransactionListener(() => {
      setTransactions(getTransactions())
    })

    return unsubscribe
  }, [])

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "groceries":
        return <ShoppingCart className="h-4 w-4" />
      case "dining":
        return <Utensils className="h-4 w-4" />
      case "entertainment":
        return <Film className="h-4 w-4" />
      case "shopping":
        return <ShoppingBag className="h-4 w-4" />
      case "salary":
        return <IndianRupee className="h-4 w-4" />
      default:
        return <IndianRupee className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        {transactions.length > 0 ? (
          transactions.slice(0, 5).map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-4 border-b last:border-b-0">
              <div className="flex items-center gap-3">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    transaction.type === "expense" ? "bg-red-100" : "bg-green-100"
                  }`}
                >
                  {transaction.type === "expense" ? (
                    getCategoryIcon(transaction.category)
                  ) : (
                    <ArrowDown className="h-4 w-4 text-green-600" />
                  )}
                </div>
                <div>
                  <p className="font-medium">{transaction.merchant}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{format(transaction.date, "d MMM")}</span>
                    <Badge variant="outline" className="text-xs">
                      {transaction.categoryLabel}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className={`text-right ${transaction.type === "expense" ? "text-red-600" : "text-green-600"}`}>
                <p className="font-medium">
                  {transaction.type === "expense" ? "-" : "+"}₹{transaction.amount.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No transactions yet</p>
            <p className="text-sm text-muted-foreground mt-1">Add your first transaction using the form</p>
          </div>
        )}
      </div>
      <div className="flex justify-center">
        <Button variant="outline" size="sm" asChild>
          <Link href="/expenses">View All Transactions</Link>
        </Button>
      </div>
    </div>
  )
}
