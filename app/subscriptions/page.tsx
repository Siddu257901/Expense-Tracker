import { Subscriptions } from "@/components/subscriptions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SubscriptionsPage() {
  return (
    <main className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Recurring Subscriptions</h1>
          <p className="text-muted-foreground">Manage your monthly subscriptions and recurring payments</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Subscription Manager</CardTitle>
            <CardDescription>Add and manage your recurring monthly expenses</CardDescription>
          </CardHeader>
          <CardContent>
            <Subscriptions />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
