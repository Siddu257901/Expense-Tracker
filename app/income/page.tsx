import { IncomeForm } from "@/components/income-form"
import { IncomeList } from "@/components/income-list"
import { IncomeSummary } from "@/components/income-summary"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function IncomePage() {
  return (
    <main className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Income Tracker</h1>
          <p className="text-muted-foreground">Track and manage all your income sources in one place</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Add New Income</CardTitle>
              <CardDescription>Record your latest income to keep your tracker up to date</CardDescription>
            </CardHeader>
            <CardContent>
              <IncomeForm />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
              <CardDescription>Your income at a glance</CardDescription>
            </CardHeader>
            <CardContent>
              <IncomeSummary />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Income</CardTitle>
            <CardDescription>View and manage your income sources</CardDescription>
          </CardHeader>
          <CardContent>
            <IncomeList />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
