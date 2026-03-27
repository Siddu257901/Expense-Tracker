"use client"

import { useState, useEffect } from "react"
import { Filter, IndianRupee, Search, Trash2 } from "lucide-react"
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

export function IncomeList() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    // Initial load
    setTransactions(getTransactions().filter((t) => t.type === "income"))

    // Subscribe to updates
    const unsubscribe = addTransactionListener(() => {
      setTransactions(getTransactions().filter((t) => t.type === "income"))
    })

    return unsubscribe
  }, [])

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case "upi":
        return "UPI"
      case "netbanking":
        return "Net Banking"
      case "cash":
        return "Cash"
      case "check":
        return "Check"
      default:
        return "Other"
    }
  }

  const handleDelete = (id: string) => {
    deleteTransaction(id)
  }

  const filteredTransactions = transactions.filter(
    (transaction) =>
      transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.merchant.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search income..."
            className="pl-8 w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 w-full sm:w-auto">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              <DropdownMenuCheckboxItem checked>Salary</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Investment</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Freelance</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Rental Income</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked>Other</DropdownMenuCheckboxItem>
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
              <TableHead>Source</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Received Via</TableHead>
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
                      <IndianRupee className="h-4 w-4 mr-1" />
                      {transaction.categoryLabel}
                    </Badge>
                  </TableCell>
                  <TableCell>{transaction.description}</TableCell>
                  <TableCell className="font-medium text-green-600">
                    +₹{transaction.amount.toLocaleString("en-IN")}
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
                  No income transactions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
