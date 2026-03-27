"use client"

import { useState } from "react"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Sparkles } from "lucide-react"

// Sample forecast data
const forecastData = [
  { month: "Aug", actual: 0, predicted: 43500, lower: 40000, upper: 47000 },
  { month: "Sep", actual: 0, predicted: 45200, lower: 41500, upper: 49000 },
  { month: "Oct", actual: 0, predicted: 44800, lower: 41000, upper: 48500 },
  { month: "Nov", actual: 0, predicted: 48000, lower: 44000, upper: 52000 },
  { month: "Dec", actual: 0, predicted: 52500, lower: 48000, upper: 57000 },
]

// Sample historical data (past 6 months)
const historicalData = [
  { month: "Feb", amount: 41250 },
  { month: "Mar", amount: 39800 },
  { month: "Apr", amount: 43300 },
  { month: "May", amount: 38800 },
  { month: "Jun", amount: 44400 },
  { month: "Jul", amount: 42248 },
]

// Sample category forecast
const categoryForecast = [
  { category: "Groceries", current: 12432, forecast: 13050, trend: "up" },
  { category: "Dining Out", current: 8975, forecast: 8550, trend: "down" },
  { category: "Transportation", current: 6500, forecast: 6500, trend: "stable" },
  { category: "Utilities & Bills", current: 5250, forecast: 6100, trend: "up" },
  { category: "Entertainment", current: 3825, forecast: 3600, trend: "down" },
]

// Predefined AI insights to avoid API calls
const predefinedInsights = [
  "Based on your spending patterns, I notice your grocery expenses are trending upward. Consider meal planning and buying in bulk to reduce costs. Your dining out expenses have decreased, which is helping your overall budget. For transportation, costs remain stable, but you might want to explore carpooling or public transport options to save more.",
  "Your monthly spending shows a seasonal pattern with higher expenses during festival months. I recommend setting aside extra funds for November and December when your expenses typically increase by 10-15%. Your utilities costs are rising - this might be due to seasonal changes, but check for any inefficiencies in your home.",
  "You're doing well in reducing entertainment costs! This category has decreased by 6% compared to previous months. However, your grocery and utilities bills are increasing. Consider comparing prices across different stores for groceries and reviewing your utility usage patterns to identify potential savings.",
  "Looking at your transaction history, I notice you tend to make more impulse purchases on weekends. Setting a specific weekend budget might help control these expenses. Your biggest spending category is groceries at approximately 28% of your monthly expenses, which is within the recommended range for Indian households.",
]

export function ExpenseForecast() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [aiInsight, setAiInsight] = useState<string | null>(null)

  const generateAiInsight = async () => {
    setIsGenerating(true)

    // Simulate API call delay
    setTimeout(() => {
      // Select a random insight from our predefined list
      const randomInsight = predefinedInsights[Math.floor(Math.random() * predefinedInsights.length)]
      setAiInsight(randomInsight)
      setIsGenerating(false)
    }, 1500)
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <span className="text-red-500">↑</span>
      case "down":
        return <span className="text-green-500">↓</span>
      default:
        return <span className="text-gray-500">→</span>
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-medium">Expense Forecast</h3>
            <p className="text-sm text-muted-foreground">
              Predicted spending for the next 5 months based on your historical data
            </p>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={[...historicalData, ...forecastData]}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, "Amount"]}
                  labelFormatter={(label) => `Month: ${label}`}
                />
                <Area type="monotone" dataKey="amount" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  fillOpacity={0.3}
                  strokeDasharray="5 5"
                />
                <Area type="monotone" dataKey="lower" stroke="transparent" fill="#82ca9d" fillOpacity={0.1} />
                <Area type="monotone" dataKey="upper" stroke="transparent" fill="#82ca9d" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#8884d8] rounded-full"></div>
              <span>Historical Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#82ca9d] rounded-full"></div>
              <span>Forecast</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#82ca9d] opacity-30 rounded-full"></div>
              <span>Confidence Interval</span>
            </div>
          </div>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Forecast Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm space-y-2">
                <p>
                  <span className="font-medium">Expected monthly average:</span> ₹46,800
                </p>
                <p>
                  <span className="font-medium">Trend:</span> Increasing (+5.2% over next 5 months)
                </p>
                <p>
                  <span className="font-medium">Highest expected month:</span> December (₹52,500)
                </p>
                <p>
                  <span className="font-medium">Confidence level:</span> 85%
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-medium">Category Forecast</h3>
            <p className="text-sm text-muted-foreground">Predicted spending by category for next month</p>
          </div>

          <div className="space-y-4">
            {categoryForecast.map((category, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{category.category}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant={
                            category.trend === "up" ? "destructive" : category.trend === "down" ? "success" : "outline"
                          }
                        >
                          {getTrendIcon(category.trend)}{" "}
                          {category.trend === "up" ? "Increasing" : category.trend === "down" ? "Decreasing" : "Stable"}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Current: ₹{category.current.toLocaleString("en-IN")}
                      </p>
                      <p className="font-medium">Forecast: ₹{category.forecast.toLocaleString("en-IN")}</p>
                      <p className="text-xs text-muted-foreground">
                        {category.trend === "up"
                          ? `+₹${(category.forecast - category.current).toLocaleString("en-IN")} (+${((category.forecast / category.current - 1) * 100).toFixed(1)}%)`
                          : category.trend === "down"
                            ? `-₹${(category.current - category.forecast).toLocaleString("en-IN")} (-${((1 - category.forecast / category.current) * 100).toFixed(1)}%)`
                            : "No change expected"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-medium">AI-Powered Insights</h3>
              <Sparkles className="h-4 w-4 text-yellow-500" />
            </div>
            <p className="text-sm text-muted-foreground">
              Get personalized financial insights based on your spending patterns
            </p>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="p-6">
              {aiInsight ? (
                <div className="space-y-4">
                  <p className="text-sm">{aiInsight}</p>
                  <Button variant="outline" size="sm" onClick={generateAiInsight} disabled={isGenerating}>
                    Regenerate Insights
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-4 py-8">
                  <Sparkles className="h-8 w-8 text-yellow-500" />
                  <div className="text-center">
                    <h4 className="font-medium mb-2">Get AI-Powered Financial Insights</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Our AI can analyze your spending patterns and provide personalized recommendations
                    </p>
                    <Button
                      onClick={generateAiInsight}
                      disabled={isGenerating}
                      className="w-full bg-indigo-600 hover:bg-indigo-700"
                    >
                      {isGenerating ? "Generating..." : "Generate Insights"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Potential Savings</CardTitle>
              <CardDescription>Areas where you could potentially reduce spending</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Groceries</Badge>
                  </div>
                  <p className="font-medium">₹1,500-2,000/month</p>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Dining Out</Badge>
                  </div>
                  <p className="font-medium">₹800-1,200/month</p>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Entertainment</Badge>
                  </div>
                  <p className="font-medium">₹500-800/month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
