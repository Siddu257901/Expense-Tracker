"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Check, Link, Lock, Shield, AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// Sample Indian banks
const indianBanks = [
  "State Bank of India",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Punjab National Bank",
  "Bank of Baroda",
  "Canara Bank",
  "Union Bank of India",
  "Yes Bank",
]

export function BankAccount() {
  const [step, setStep] = useState(1)
  const [selectedBank, setSelectedBank] = useState("")
  const [isLinked, setIsLinked] = useState(false)

  const handleBankSelect = (value: string) => {
    setSelectedBank(value)
    setStep(2)
  }

  const handleConnect = () => {
    // In a real app, this would handle the bank authentication
    setStep(3)
    setTimeout(() => {
      setIsLinked(true)
    }, 2000)
  }

  return (
    <div className="space-y-4">
      <Alert className="bg-amber-50 border-amber-200">
        <AlertCircle className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Demo Mode</AlertTitle>
        <AlertDescription className="text-amber-700">
          This is a simulation. No actual bank connection is established in this demo.
        </AlertDescription>
      </Alert>

      {isLinked ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg bg-green-50">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium">{selectedBank}</p>
                <p className="text-sm text-muted-foreground">Connected successfully (Demo)</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setIsLinked(false)}>
              Disconnect
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">
            <p>Your transactions will be automatically imported every day.</p>
            <p className="mt-2">Last sync: Today, 10:30 AM</p>
          </div>
        </div>
      ) : (
        <>
          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="bank">Select Your Bank</Label>
                <Select onValueChange={handleBankSelect}>
                  <SelectTrigger id="bank">
                    <SelectValue placeholder="Choose a bank" />
                  </SelectTrigger>
                  <SelectContent>
                    {indianBanks.map((bank) => (
                      <SelectItem key={bank} value={bank}>
                        {bank}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
                <Shield className="h-4 w-4" />
                <span>Your banking credentials are encrypted and secure</span>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="username">Customer ID / Username</Label>
                  <Input id="username" placeholder="Enter your customer ID" />
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" placeholder="Enter your password" />
                </div>
                <Button onClick={handleConnect} className="w-full">
                  <Link className="h-4 w-4 mr-2" />
                  Connect to {selectedBank}
                </Button>
              </div>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground mt-4">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  <span>Your credentials are never stored on our servers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span>Bank-level security with 256-bit encryption</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="mt-2">
                Back to bank selection
              </Button>
            </>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-16 h-16 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin mb-4"></div>
              <h3 className="text-lg font-medium mb-2">Connecting to {selectedBank}</h3>
              <p className="text-sm text-muted-foreground text-center">
                Please wait while we securely connect to your bank account. This may take a few moments.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
