import { CategoryChart } from "@/components/category-chart"
import { CategoryBreakdown } from "@/components/category-breakdown"
import { CustomCategoryManager } from "@/components/custom-category-manager"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CategoriesPage() {
  return (
    <main className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Spending Categories</h1>
          <p className="text-muted-foreground">
            Analyze your spending patterns by category and manage custom categories
          </p>
        </div>

        <Tabs defaultValue="analysis">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="analysis">Category Analysis</TabsTrigger>
            <TabsTrigger value="manage">Manage Categories</TabsTrigger>
          </TabsList>

          <TabsContent value="analysis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Category Visualization</CardTitle>
                <CardDescription>Visual breakdown of your spending by category</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <CategoryChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Breakdown</CardTitle>
                <CardDescription>Detailed analysis of your spending by category</CardDescription>
              </CardHeader>
              <CardContent>
                <CategoryBreakdown />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="manage">
            <Card>
              <CardHeader>
                <CardTitle>Custom Categories</CardTitle>
                <CardDescription>Create and manage custom categories for your transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <CustomCategoryManager />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
