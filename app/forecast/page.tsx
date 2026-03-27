import { ExpenseForecast } from "@/components/expense-forecast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ForecastPage() {
  return (
    <main className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">AI Expense Forecast</h1>
          <p className="text-muted-foreground">Get AI-powered predictions about your future expenses</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Expense Forecast</CardTitle>
            <CardDescription>Predicted spending for the next few months based on your historical data</CardDescription>
          </CardHeader>
          <CardContent>
            <ExpenseForecast />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
