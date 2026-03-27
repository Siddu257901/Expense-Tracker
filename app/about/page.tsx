import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { IndianRupee, BookOpen, Code, School, User, Calendar, Briefcase } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        <div className="flex flex-col gap-2 text-center">
          <div className="mx-auto w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-2">
            <IndianRupee className="h-10 w-10 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
            Expense Tracker
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="h-5 w-5 text-indigo-500" />
                <CardTitle>Project Overview</CardTitle>
              </div>
              <CardDescription>A comprehensive financial management application</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                This expense tracker application features expense and income tracking, subscription management, category
                analysis, and AI-powered forecasting to help users manage their finances effectively.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <Calendar className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">Academic Year</h3>
                    <p className="text-sm text-muted-foreground">{new Date().getFullYear()}</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <School className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">Batch & Section</h3>
                    <p className="text-sm text-muted-foreground">Batch 17 | CSE-C</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <Briefcase className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">Project Type</h3>
                    <p className="text-sm text-muted-foreground">Real-time Field Project</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <Code className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">Technologies</h3>
                    <p className="text-sm text-muted-foreground">Next.js, React, TypeScript, Tailwind</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <User className="h-5 w-5 text-indigo-500" />
                <CardTitle>Contributor</CardTitle>
              </div>
              <CardDescription>Project contributor</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-indigo-100 p-2 rounded-full">
                      <User className="h-4 w-4 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">Vardhan Bandari</h3>
                      <p className="text-xs text-muted-foreground">23B81A05J7</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="bg-white p-3 rounded-full shadow-sm">
                <IndianRupee className="h-8 w-8 text-indigo-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Expense Tracker Features</h2>
                <p className="text-sm text-indigo-900/70 max-w-2xl">
                  Track expenses and income, manage subscriptions, analyze spending patterns by category, and get
                  AI-powered insights to help you make better financial decisions.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mt-2">
                <div className="bg-white/80 p-3 rounded-lg text-center">
                  <p className="text-sm font-medium text-indigo-700">Expense Tracking</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg text-center">
                  <p className="text-sm font-medium text-indigo-700">Income Management</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg text-center">
                  <p className="text-sm font-medium text-indigo-700">Subscriptions</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg text-center">
                  <p className="text-sm font-medium text-indigo-700">AI Insights</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
