"use client"

import { useState, useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { CalendarIcon, Plus, Trash2 } from "lucide-react"
import { format, isSameDay, isAfter } from "date-fns"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/use-toast"
import { addTransaction } from "./expense-form"

// Define subscription type
export type Subscription = {
  id: string
  name: string
  amount: number
  category: string
  categoryLabel: string
  billingDate: Date
  paymentMethod: string
  lastProcessed: Date | null
}

// Load subscriptions from localStorage
export const loadSubscriptions = (): Subscription[] => {
  if (typeof window !== "undefined") {
    const savedSubscriptions = localStorage.getItem("subscriptions")
    if (savedSubscriptions) {
      try {
        return JSON.parse(savedSubscriptions, (key, value) => {
          if (key === "billingDate" || key === "lastProcessed") {
            return value ? new Date(value) : null
          }
          return value
        })
      } catch (error) {
        console.error("Error loading subscriptions from localStorage:", error)
        return []
      }
    }
  }
  return []
}

// Save subscriptions to localStorage
const saveSubscriptions = (subscriptions: Subscription[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("subscriptions", JSON.stringify(subscriptions))
  }
}

// Process subscriptions - add transactions for any due subscriptions
const processSubscriptions = (subscriptions: Subscription[]): Subscription[] => {
  const today = new Date()
  const currentMonth = today.getMonth()
  const currentYear = today.getFullYear()

  return subscriptions.map((subscription) => {
    // Create a date for this month's billing date
    const billingDay = subscription.billingDate.getDate()
    const thisMonthBilling = new Date(currentYear, currentMonth, billingDay)

    // If billing date has passed and we haven't processed it yet for this month
    if (
      (isAfter(today, thisMonthBilling) || isSameDay(today, thisMonthBilling)) &&
      (!subscription.lastProcessed ||
        subscription.lastProcessed.getMonth() !== currentMonth ||
        subscription.lastProcessed.getFullYear() !== currentYear)
    ) {
      // Add transaction for this subscription
      const transaction = {
        id: `sub-${subscription.id}-${Date.now()}`,
        amount: subscription.amount,
        category: subscription.category,
        categoryLabel: subscription.categoryLabel,
        date: new Date(thisMonthBilling),
        description: `Monthly subscription: ${subscription.name}`,
        paymentMethod: subscription.paymentMethod,
        merchant: subscription.name,
        type: "expense" as const,
      }

      addTransaction(transaction)

      // Update last processed date
      return {
        ...subscription,
        lastProcessed: new Date(),
      }
    }

    return subscription
  })
}

// Form schema
const formSchema = z.object({
  name: z.string().min(1, { message: "Please enter a subscription name" }),
  amount: z.string().refine((val) => !isNaN(Number.parseFloat(val)) && Number.parseFloat(val) > 0, {
    message: "Amount must be a positive number",
  }),
  category: z.string({ required_error: "Please select a category" }),
  billingDate: z.date({ required_error: "Please select a billing date" }),
  paymentMethod: z.string({ required_error: "Please select a payment method" }),
})

export function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])

  useEffect(() => {
    // Load subscriptions
    const loadedSubscriptions = loadSubscriptions()

    // Process any due subscriptions
    const processedSubscriptions = processSubscriptions(loadedSubscriptions)

    // Save if any were processed
    if (JSON.stringify(loadedSubscriptions) !== JSON.stringify(processedSubscriptions)) {
      saveSubscriptions(processedSubscriptions)
    }

    setSubscriptions(processedSubscriptions)

    // Set up interval to check subscriptions daily
    const interval = setInterval(() => {
      setSubscriptions((prevSubscriptions) => {
        const processed = processSubscriptions(prevSubscriptions)
        if (JSON.stringify(prevSubscriptions) !== JSON.stringify(processed)) {
          saveSubscriptions(processed)
          return processed
        }
        return prevSubscriptions
      })
    }, 86400000) // Check once per day

    return () => clearInterval(interval)
  }, [])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      amount: "",
      billingDate: new Date(),
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newSubscription: Subscription = {
      id: Date.now().toString(),
      name: values.name,
      amount: Number.parseFloat(values.amount),
      category: values.category,
      categoryLabel: getCategoryLabel(values.category),
      billingDate: values.billingDate,
      paymentMethod: values.paymentMethod,
      lastProcessed: null,
    }

    // Check if we should process this subscription immediately
    const today = new Date()
    const billingDay = newSubscription.billingDate.getDate()
    const thisMonthBilling = new Date(today.getFullYear(), today.getMonth(), billingDay)

    if (isAfter(today, thisMonthBilling) || isSameDay(today, thisMonthBilling)) {
      // Add transaction for this month
      const transaction = {
        id: `sub-${newSubscription.id}-${Date.now()}`,
        amount: newSubscription.amount,
        category: newSubscription.category,
        categoryLabel: newSubscription.categoryLabel,
        date: new Date(thisMonthBilling),
        description: `Monthly subscription: ${newSubscription.name}`,
        paymentMethod: newSubscription.paymentMethod,
        merchant: newSubscription.name,
        type: "expense" as const,
      }

      addTransaction(transaction)
      newSubscription.lastProcessed = new Date()
    }

    const updatedSubscriptions = [...subscriptions, newSubscription]
    setSubscriptions(updatedSubscriptions)
    saveSubscriptions(updatedSubscriptions)

    toast({
      title: "Subscription added",
      description: `${values.name} for ₹${values.amount}/month`,
    })

    form.reset({
      name: "",
      amount: "",
      billingDate: new Date(),
    })
  }

  const handleDelete = (id: string) => {
    const updatedSubscriptions = subscriptions.filter((sub) => sub.id !== id)
    setSubscriptions(updatedSubscriptions)
    saveSubscriptions(updatedSubscriptions)

    toast({
      title: "Subscription removed",
      description: "The subscription has been removed from your account",
    })
  }

  const getCategoryLabel = (categoryId: string): string => {
    const categoryMap: Record<string, string> = {
      streaming: "Streaming",
      utilities: "Utilities",
      software: "Software",
      membership: "Membership",
      telecom: "Telecom",
      insurance: "Insurance",
      other: "Other",
    }

    return categoryMap[categoryId] || categoryId
  }

  const getCategoryColor = (category: string): string => {
    const colorMap: Record<string, string> = {
      streaming: "bg-purple-100 text-purple-800",
      utilities: "bg-blue-100 text-blue-800",
      software: "bg-green-100 text-green-800",
      membership: "bg-yellow-100 text-yellow-800",
      telecom: "bg-orange-100 text-orange-800",
      insurance: "bg-red-100 text-red-800",
      other: "bg-gray-100 text-gray-800",
    }

    return colorMap[category] || "bg-gray-100 text-gray-800"
  }

  const totalMonthly = subscriptions.reduce((sum, sub) => sum + sub.amount, 0)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-medium mb-4">Add New Subscription</h3>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subscription Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Netflix, Spotify, etc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Monthly Amount (₹)</FormLabel>
                    <FormControl>
                      <Input placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="streaming">Streaming</SelectItem>
                          <SelectItem value="utilities">Utilities</SelectItem>
                          <SelectItem value="software">Software</SelectItem>
                          <SelectItem value="membership">Membership</SelectItem>
                          <SelectItem value="telecom">Telecom</SelectItem>
                          <SelectItem value="insurance">Insurance</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="billingDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Billing Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={`w-full pl-3 text-left font-normal ${
                                !field.value ? "text-muted-foreground" : ""
                              }`}
                            >
                              {field.value ? format(field.value, "d") : <span>Pick a date</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            initialFocus
                            disabled={(date) => {
                              // Only allow dates 1-28 (to avoid month end issues)
                              const day = date.getDate()
                              return day < 1 || day > 28
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Payment Method</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select payment method" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="credit">Credit Card</SelectItem>
                        <SelectItem value="debit">Debit Card</SelectItem>
                        <SelectItem value="upi">UPI</SelectItem>
                        <SelectItem value="netbanking">Net Banking</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Subscription
              </Button>
            </form>
          </Form>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Your Subscriptions</h3>
            <Badge variant="outline" className="text-lg font-semibold">
              ₹{totalMonthly.toLocaleString("en-IN")}/mo
            </Badge>
          </div>

          {subscriptions.length > 0 ? (
            <div className="space-y-3">
              {subscriptions.map((subscription) => (
                <Card key={subscription.id}>
                  <CardContent className="p-4 flex justify-between items-center">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{subscription.name}</h4>
                        <Badge className={getCategoryColor(subscription.category)}>{subscription.categoryLabel}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Bills on {format(subscription.billingDate, "do")} of each month
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-semibold">₹{subscription.amount.toLocaleString("en-IN")}</p>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(subscription.id)}>
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center p-8 border rounded-lg bg-muted/20">
              <p className="text-muted-foreground">No subscriptions added yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add your recurring subscriptions to track monthly expenses
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
