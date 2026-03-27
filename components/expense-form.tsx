"use client"

import { useState, useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { CalendarIcon, ArrowDown, ArrowUp } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { toast } from "@/components/ui/use-toast"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { loadCategories, type CustomCategory } from "./custom-category-manager"

// Create a global store for transactions
export type Transaction = {
  id: string
  amount: number
  category: string
  categoryLabel: string
  date: Date
  description: string
  paymentMethod: string
  merchant: string
  type: "expense" | "income"
}

// Event listeners for transaction updates
export const listeners: Array<() => void> = []

// Load transactions from localStorage safely (SSR aware)
const loadTransactions = () => {
  if (typeof window === "undefined") return []
  const saved = localStorage.getItem("transactions")
  if (!saved) return []
  try {
    return JSON.parse(saved, (key, value) => (key === "date" ? new Date(value) : value))
  } catch (err) {
    console.error("Error loading transactions from localStorage:", err)
    return []
  }
}

// Single source of truth for transactions
let transactions: Transaction[] = typeof window !== "undefined" ? loadTransactions() : []

// Persist to localStorage (no-op on server)
const saveTransactions = () => {
  if (typeof window !== "undefined") {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }
}

export function addTransactionListener(listener: () => void) {
  listeners.push(listener)
  return () => {
    const index = listeners.indexOf(listener)
    if (index > -1) {
      listeners.splice(index, 1)
    }
  }
}

export function getTransactions() {
  return [...transactions]
}

export function addTransaction(transaction: Transaction) {
  transactions = [transaction, ...transactions]
  saveTransactions() // Save to localStorage
  listeners.forEach((listener) => listener())
}

export function deleteTransaction(id: string) {
  transactions = transactions.filter((t) => t.id !== id)
  saveTransactions() // Save to localStorage
  listeners.forEach((listener) => listener())
}

// Calculate total expenses for the current month
export function getCurrentMonthExpenses(): number {
  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  return transactions
    .filter((t) => t.type === "expense" && t.date.getMonth() === currentMonth && t.date.getFullYear() === currentYear)
    .reduce((sum, t) => sum + t.amount, 0)
}

// Calculate total income for the current month
export function getCurrentMonthIncome(): number {
  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  return transactions
    .filter((t) => t.type === "income" && t.date.getMonth() === currentMonth && t.date.getFullYear() === currentYear)
    .reduce((sum, t) => sum + t.amount, 0)
}

// Get biggest expense category for the current month
export function getBiggestExpenseCategory(): { category: string; amount: number } | null {
  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const categoryTotals: Record<string, number> = {}

  transactions
    .filter((t) => t.type === "expense" && t.date.getMonth() === currentMonth && t.date.getFullYear() === currentYear)
    .forEach((t) => {
      categoryTotals[t.categoryLabel] = (categoryTotals[t.categoryLabel] || 0) + t.amount
    })

  if (Object.keys(categoryTotals).length === 0) {
    return null
  }

  const biggestCategory = Object.entries(categoryTotals).reduce(
    (max, [category, amount]) => (amount > max[1] ? [category, amount] : max),
    ["", 0],
  )

  return {
    category: biggestCategory[0],
    amount: biggestCategory[1],
  }
}

const formSchema = z.object({
  amount: z.string().refine((val) => !isNaN(Number.parseFloat(val)) && Number.parseFloat(val) > 0, {
    message: "Amount must be a positive number",
  }),
  category: z.string({
    required_error: "Please select a category",
  }),
  date: z.date({
    required_error: "Please select a date",
  }),
  description: z.string().optional(),
  paymentMethod: z.string({
    required_error: "Please select a payment method",
  }),
  merchant: z.string().min(1, {
    message: "Please enter a merchant name",
  }),
})

export function ExpenseForm() {
  const [transactionType, setTransactionType] = useState<"expense" | "income">("expense")
  const [categories, setCategories] = useState<CustomCategory[]>([])

  useEffect(() => {
    setCategories(loadCategories())
  }, [])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: "",
      description: "",
      date: new Date(),
      merchant: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Find the category label
    const category = categories.find((c) => c.id === values.category)
    const categoryLabel = category ? category.name : values.category

    // Create a new transaction
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      amount: Number.parseFloat(values.amount),
      category: values.category,
      categoryLabel: categoryLabel,
      date: values.date,
      description: values.description || "",
      paymentMethod: values.paymentMethod,
      merchant: values.merchant,
      type: transactionType,
    }

    // Add the transaction to our store
    addTransaction(newTransaction)

    // Show success message
    toast({
      title: transactionType === "expense" ? "Expense added" : "Income added",
      description: `₹${values.amount} for ${values.merchant}`,
    })

    // Reset the form
    form.reset({
      amount: "",
      description: "",
      date: new Date(),
      merchant: "",
    })
  }

  // Filter categories based on transaction type
  const filteredCategories = categories.filter(
    (category) => category.type === transactionType || category.type === "both",
  )

  return (
    <div className="space-y-4">
      <Tabs
        value={transactionType}
        onValueChange={(value) => setTransactionType(value as "expense" | "income")}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="expense" className="flex items-center gap-1">
            <ArrowUp className="h-4 w-4 text-red-500" />
            Expense
          </TabsTrigger>
          <TabsTrigger value="income" className="flex items-center gap-1">
            <ArrowDown className="h-4 w-4 text-green-500" />
            Income
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount (₹)</FormLabel>
                  <FormControl>
                    <Input placeholder="0.00" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="merchant"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{transactionType === "expense" ? "Merchant" : "Source"}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={transactionType === "expense" ? "Store or merchant name" : "Company or source"}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {filteredCategories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                            {category.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={`w-full pl-3 text-left font-normal ${!field.value ? "text-muted-foreground" : ""}`}
                        >
                          {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{transactionType === "expense" ? "Payment Method" : "Received Via"}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            transactionType === "expense" ? "Select payment method" : "Select receipt method"
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="upi">UPI</SelectItem>
                      <SelectItem value="credit">Credit Card</SelectItem>
                      <SelectItem value="debit">Debit Card</SelectItem>
                      <SelectItem value="netbanking">Net Banking</SelectItem>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description (Optional)</FormLabel>
                <FormControl>
                  <Textarea placeholder="Add details about this transaction" className="resize-none" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full">
            {transactionType === "expense" ? "Add Expense" : "Add Income"}
          </Button>
        </form>
      </Form>
    </div>
  )
}
