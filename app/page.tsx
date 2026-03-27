import Link from "next/link"
import { BankAccount } from "@/components/bank-account"
import { RecentTransactions } from "@/components/recent-transactions"
import { ExpenseSummary } from "@/components/expense-summary"
import { QuickExpenseForm } from "@/components/quick-expense-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, CreditCard, PieChart, Sparkles, Repeat, ArrowDown, BarChart3, TrendingUp } from "lucide-react"
import { SubscriptionSummary } from "@/components/subscription-summary"

export default function Home() {
  return (
    <main className="container mx-auto py-8 px-4 md:px-6 space-y-8">
      <div className="flex flex-col gap-3">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-6 shadow-md">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Personal Finance Dashboard</h1>
          <p className="text-indigo-100 max-w-2xl">
            Track your expenses, analyze spending patterns, and get AI-powered insights to help you make better
            financial decisions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 border-indigo-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-indigo-50 to-indigo-100/50 rounded-t-lg">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <div className="bg-indigo-100 p-1 rounded-full">
                  <TrendingUp className="h-4 w-4 text-indigo-600" />
                </div>
                Link Your Bank Account
              </CardTitle>
              <CardDescription>Connect your bank account to automatically import transactions</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <BankAccount />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-indigo-100 shadow-sm">
            <CardHeader className="pb-2 bg-gradient-to-r from-indigo-50 to-indigo-100/50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <div className="bg-indigo-100 p-1 rounded-full">
                  <BarChart3 className="h-4 w-4 text-indigo-600" />
                </div>
                Monthly Overview
              </CardTitle>
              <CardDescription>Your spending at a glance</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <ExpenseSummary />
            </CardContent>
          </Card>

          <Card className="border-indigo-100 shadow-sm">
            <CardHeader className="pb-2 bg-gradient-to-r from-indigo-50 to-indigo-100/50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <div className="bg-indigo-100 p-1 rounded-full">
                  <Repeat className="h-4 w-4 text-indigo-600" />
                </div>
                Subscriptions
              </CardTitle>
              <CardDescription>Your recurring payments</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <SubscriptionSummary />
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 border-indigo-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-indigo-50 to-indigo-100/50 rounded-t-lg">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <div className="bg-indigo-100 p-1 rounded-full">
                  <ArrowRight className="h-4 w-4 text-indigo-600" />
                </div>
                Recent Transactions
              </CardTitle>
              <CardDescription>Your latest expenses and income</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild className="border-indigo-200 hover:bg-indigo-50">
              <Link href="/expenses">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-6">
            <RecentTransactions />
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="border-indigo-100 shadow-sm">
            <CardHeader className="pb-2 bg-gradient-to-r from-indigo-50 to-indigo-100/50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <div className="bg-indigo-100 p-1 rounded-full">
                  <CreditCard className="h-4 w-4 text-indigo-600" />
                </div>
                Quick Add
              </CardTitle>
              <CardDescription>Record a new expense</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <QuickExpenseForm />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-100 to-purple-100 border-none shadow-md">
            <CardContent className="pt-6 p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="bg-white p-1.5 rounded-full">
                    <Sparkles className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-indigo-900">AI Insights</h3>
                </div>
                <p className="text-sm text-indigo-900/80">
                  Get personalized financial advice based on your spending patterns
                </p>
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700" asChild>
                  <Link href="/forecast">View AI Forecast</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Link href="/expenses" className="group">
          <Card className="h-full transition-all hover:border-indigo-300 hover:shadow-md border-indigo-100 shadow-sm">
            <CardContent className="pt-6 flex flex-col items-center text-center p-6">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <CreditCard className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-medium mb-2">Expense Tracker</h3>
              <p className="text-sm text-muted-foreground mb-4">
                View, filter, and manage all your expenses in one place
              </p>
              <Button variant="outline" size="sm" className="group-hover:bg-indigo-50 border-indigo-200">
                View Expenses
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/income" className="group">
          <Card className="h-full transition-all hover:border-indigo-300 hover:shadow-md border-indigo-100 shadow-sm">
            <CardContent className="pt-6 flex flex-col items-center text-center p-6">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <ArrowDown className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-medium mb-2">Income Tracker</h3>
              <p className="text-sm text-muted-foreground mb-4">Record and manage your income sources</p>
              <Button variant="outline" size="sm" className="group-hover:bg-indigo-50 border-indigo-200">
                View Income
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/subscriptions" className="group">
          <Card className="h-full transition-all hover:border-indigo-300 hover:shadow-md border-indigo-100 shadow-sm">
            <CardContent className="pt-6 flex flex-col items-center text-center p-6">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <Repeat className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-medium mb-2">Subscriptions</h3>
              <p className="text-sm text-muted-foreground mb-4">Manage recurring payments and monthly subscriptions</p>
              <Button variant="outline" size="sm" className="group-hover:bg-indigo-50 border-indigo-200">
                View Subscriptions
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href="/categories" className="group">
          <Card className="h-full transition-all hover:border-indigo-300 hover:shadow-md border-indigo-100 shadow-sm">
            <CardContent className="pt-6 flex flex-col items-center text-center p-6">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <PieChart className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-medium mb-2">Spending Categories</h3>
              <p className="text-sm text-muted-foreground mb-4">Analyze your spending patterns by category</p>
              <Button variant="outline" size="sm" className="group-hover:bg-indigo-50 border-indigo-200">
                View Categories
              </Button>
            </CardContent>
          </Card>
        </Link>
      </div>
    </main>
  )
}
