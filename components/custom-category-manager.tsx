"use client"

import { useState, useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Plus, Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Define custom category type
export type CustomCategory = {
  id: string
  name: string
  color: string
  type: "expense" | "income" | "both"
}

// Default categories
const defaultExpenseCategories = [
  { id: "groceries", name: "Groceries", color: "#8884d8", type: "expense" as const },
  { id: "dining", name: "Dining Out", color: "#82ca9d", type: "expense" as const },
  { id: "transportation", name: "Transportation", color: "#ffc658", type: "expense" as const },
  { id: "utilities", name: "Utilities & Bills", color: "#ff8042", type: "expense" as const },
  { id: "entertainment", name: "Entertainment", color: "#0088fe", type: "expense" as const },
  { id: "shopping", name: "Shopping", color: "#00C49F", type: "expense" as const },
  { id: "healthcare", name: "Healthcare", color: "#FFBB28", type: "expense" as const },
  { id: "education", name: "Education", color: "#FF8042", type: "expense" as const },
  { id: "travel", name: "Travel", color: "#8884d8", type: "expense" as const },
  { id: "other", name: "Other", color: "#82ca9d", type: "expense" as const },
]

const defaultIncomeCategories = [
  { id: "salary", name: "Salary", color: "#8884d8", type: "income" as const },
  { id: "investment", name: "Investment", color: "#82ca9d", type: "income" as const },
  { id: "freelance", name: "Freelance", color: "#ffc658", type: "income" as const },
  { id: "rental", name: "Rental Income", color: "#ff8042", type: "income" as const },
  { id: "refund", name: "Refund", color: "#0088fe", type: "income" as const },
  { id: "gift", name: "Gift", color: "#00C49F", type: "income" as const },
  { id: "other", name: "Other", color: "#FFBB28", type: "income" as const },
]

// Load categories from localStorage
export const loadCategories = (): CustomCategory[] => {
  if (typeof window === "undefined") {
    // Return default categories when running on the server
    return [...defaultExpenseCategories, ...defaultIncomeCategories]
  }

  const savedCategories = localStorage.getItem("customCategories")
  if (savedCategories) {
    try {
      return JSON.parse(savedCategories)
    } catch (error) {
      console.error("Error loading categories from localStorage:", error)
      return [...defaultExpenseCategories, ...defaultIncomeCategories]
    }
  }
  return [...defaultExpenseCategories, ...defaultIncomeCategories]
}

// Save categories to localStorage
const saveCategories = (categories: CustomCategory[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("customCategories", JSON.stringify(categories))
  }
}

// Form schema
const formSchema = z.object({
  name: z.string().min(1, { message: "Please enter a category name" }),
  color: z.string().min(1, { message: "Please select a color" }),
  type: z.enum(["expense", "income", "both"], {
    required_error: "Please select a category type",
  }),
})

// Color options
const colorOptions = [
  { value: "#8884d8", label: "Purple" },
  { value: "#82ca9d", label: "Green" },
  { value: "#ffc658", label: "Yellow" },
  { value: "#ff8042", label: "Orange" },
  { value: "#0088fe", label: "Blue" },
  { value: "#00C49F", label: "Teal" },
  { value: "#FFBB28", label: "Gold" },
  { value: "#FF8042", label: "Coral" },
  { value: "#a4de6c", label: "Light Green" },
  { value: "#d0ed57", label: "Lime" },
]

export function CustomCategoryManager() {
  const [categories, setCategories] = useState<CustomCategory[]>([])
  const [editingCategory, setEditingCategory] = useState<CustomCategory | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState<"all" | "expense" | "income">("all")

  useEffect(() => {
    setCategories(loadCategories())
  }, [])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      color: "#8884d8",
      type: "expense",
    },
  })

  useEffect(() => {
    if (editingCategory) {
      form.reset({
        name: editingCategory.name,
        color: editingCategory.color,
        type: editingCategory.type,
      })
    } else {
      form.reset({
        name: "",
        color: "#8884d8",
        type: "expense",
      })
    }
  }, [editingCategory, form])

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (editingCategory) {
      // Update existing category
      const updatedCategories = categories.map((cat) =>
        cat.id === editingCategory.id ? { ...cat, name: values.name, color: values.color, type: values.type } : cat,
      )
      setCategories(updatedCategories)
      saveCategories(updatedCategories)

      toast({
        title: "Category updated",
        description: `${values.name} has been updated`,
      })
    } else {
      // Add new category
      const newCategory: CustomCategory = {
        id: Date.now().toString(),
        name: values.name,
        color: values.color,
        type: values.type,
      }

      const updatedCategories = [...categories, newCategory]
      setCategories(updatedCategories)
      saveCategories(updatedCategories)

      toast({
        title: "Category added",
        description: `${values.name} has been added to your categories`,
      })
    }

    setEditingCategory(null)
    setIsDialogOpen(false)
    form.reset({
      name: "",
      color: "#8884d8",
      type: "expense",
    })
  }

  const handleEdit = (category: CustomCategory) => {
    setEditingCategory(category)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    // Don't allow deletion of default categories
    const isDefault = [...defaultExpenseCategories, ...defaultIncomeCategories].some((cat) => cat.id === id)

    if (isDefault) {
      toast({
        title: "Cannot delete default category",
        description: "Default categories cannot be deleted",
        variant: "destructive",
      })
      return
    }

    const updatedCategories = categories.filter((cat) => cat.id !== id)
    setCategories(updatedCategories)
    saveCategories(updatedCategories)

    toast({
      title: "Category deleted",
      description: "The category has been removed",
    })
  }

  const filteredCategories = categories.filter(
    (cat) => categoryFilter === "all" || cat.type === categoryFilter || cat.type === "both",
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-medium">Category Management</h3>
          <p className="text-sm text-muted-foreground">Create and manage custom categories for your transactions</p>
        </div>

        <div className="flex items-center gap-2">
          <Select value={categoryFilter} onValueChange={(value) => setCategoryFilter(value as any)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="expense">Expense Only</SelectItem>
              <SelectItem value="income">Income Only</SelectItem>
            </SelectContent>
          </Select>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingCategory(null)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingCategory ? "Edit Category" : "Add New Category"}</DialogTitle>
                <DialogDescription>
                  {editingCategory
                    ? "Update the details of your existing category"
                    : "Create a new category for organizing your transactions"}
                </DialogDescription>
              </DialogHeader>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Groceries, Rent, etc." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="expense">Expense</SelectItem>
                            <SelectItem value="income">Income</SelectItem>
                            <SelectItem value="both">Both</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="color"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Color</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a color">
                                <div className="flex items-center gap-2">
                                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: field.value }} />
                                  <span>
                                    {colorOptions.find((c) => c.value === field.value)?.label || "Select a color"}
                                  </span>
                                </div>
                              </SelectValue>
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {colorOptions.map((color) => (
                              <SelectItem key={color.value} value={color.value}>
                                <div className="flex items-center gap-2">
                                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: color.value }} />
                                  <span>{color.label}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsDialogOpen(false)
                        setEditingCategory(null)
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">{editingCategory ? "Update Category" : "Add Category"}</Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {filteredCategories.map((category) => (
          <Card key={category.id} className="overflow-hidden">
            <div className="h-1.5" style={{ backgroundColor: category.color }} />
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }} />
                  <span className="font-medium">{category.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs">
                    {category.type === "both" ? "Expense & Income" : category.type === "expense" ? "Expense" : "Income"}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(category)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(category.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
