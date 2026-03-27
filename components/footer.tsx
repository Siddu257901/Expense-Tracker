import Link from "next/link"
import { IndianRupee, Info } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="border-t mt-auto py-6 bg-gradient-to-r from-slate-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-100 p-1.5 rounded-full">
              <IndianRupee className="h-5 w-5 text-indigo-600" />
            </div>
            <span className="font-semibold text-slate-800">Expense Tracker</span>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-sm text-slate-600 font-medium">Real-time Field Project | Batch 17 | CSE-C Section</p>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="h-6 px-2" asChild>
                <Link href="/about">
                  <Info className="h-3.5 w-3.5 mr-1" />
                  About
                </Link>
              </Button>
              <p className="text-xs text-slate-500">© {new Date().getFullYear()}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
