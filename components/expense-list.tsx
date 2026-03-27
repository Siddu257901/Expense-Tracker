"use client"

import { useState, useEffect } from "react"
import {
  ArrowDown,
  ArrowUp,
  Filter,
  IndianRupee,
  Search,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Utensils,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { getTransactions, addTransactionListener, type Transaction, deleteTransaction } from "./expense-form"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ExpenseList() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [transactionType, setTransactionType] = useState<"all" | "expense" | "income">("all")

  useEffect(() => {
    // Initial load
    setTransactions(getTransactions())

    // Subscribe to updates
    const unsubscribe = addTransactionListener(() => {
      setTransactions(getTransactions())

      // Update the summary elements if they exist
      const totalElement = document.getElementById("expenses-summary-total")
      const categoryElement = document.getElementById("expenses-summary-category")
      const amountElement = document.getElementById("expenses-summary-amount")

      if (totalElement && categoryElement && amountElement) {
        const expenses = getTransactions().filter((t) => t.type === "expense")
        const total = expenses.reduce((sum, t) => sum + t.amount, 0)

        totalElement.textContent = total > 0 ? `₹${total.toLocaleString("en-IN")}` : "₹0"

        if (expenses.length > 0) {
          // Find biggest category
          const categoryTotals: Record<string, number> = {}
          expenses.forEach((t) => {
            categoryTotals[t.categoryLabel] = (categoryTotals[t.categoryLabel] || 0) + t.amount
          })

          const biggestCategory = Object.entries(categoryTotals).reduce(
            (max, [category, amount]) => (amount > max[1] ? [category, amount] : max),
            ["", 0],
          )

          categoryElement.textContent = biggestCategory[0]
          amountElement.textContent = `₹${biggestCategory[1].toLocaleString("en-IN")}`
        } else {
          categoryElement.textContent = "No expenses yet"
          amountElement.textContent = ""
        }
      }
    })

    return unsubscribe
  }, [])

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "groceries":
        return <ShoppingCart className="h-4 w-4 mr-1" />
      case "dining":
        return <Utensils className="h-4 w-4 mr-1" />
      case "transportation":
        return <IndianRupee className="h-4 w-4 mr-1" />
      default:
        return <ShoppingBag className="h-4 w-4 mr-1" />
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

  const handleDelete = (id: string) => {
    deleteTransaction(id)
  }

  const filteredTransactions = transactions.filter(
    (transaction) =>
      (transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.merchant.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (transactionType === "all" || transaction.type === transactionType),
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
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

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 w-full sm:w-auto">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              <DropdownMenuCheckboxItem checked>Groceries</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Dining Out</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Transportation</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Utilities & Bills</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Entertainment</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Shopping</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="sm" className="h-9 w-full sm:w-auto">
            Sort
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Merchant</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{format(transaction.date, "dd MMM, yyyy")}</TableCell>
                  <TableCell>{transaction.merchant}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="flex items-center w-fit">
                      {getCategoryIcon(transaction.category)}
                      {transaction.categoryLabel}
                    </Badge>
                  </TableCell>
                  <TableCell>{transaction.description}</TableCell>
                  <TableCell
                    className={`font-medium ${transaction.type === "expense" ? "text-red-600" : "text-green-600"}`}
                  >
                    {transaction.type === "expense" ? "-" : "+"}₹{transaction.amount.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{getPaymentMethodLabel(transaction.paymentMethod)}</span>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(transaction.id)}>
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No transactions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
