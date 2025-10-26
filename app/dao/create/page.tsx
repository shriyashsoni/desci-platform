"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, CheckCircle2 } from "lucide-react"
import { useWallet } from "@/hooks/use-wallet"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function CreateDAOPage() {
  const [isCreating, setIsCreating] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    initialFunding: "",
  })
  const [created, setCreated] = useState(false)

  const { address, isConnected } = useWallet()
  const { toast } = useToast()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to create a DAO",
        variant: "destructive",
      })
      return
    }

    setIsCreating(true)

    try {
      // In production, this would deploy a new DAO contract
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "DAO created successfully!",
        description: "Your research DAO is now live",
      })

      setCreated(true)

      // Redirect after 2 seconds
      setTimeout(() => {
        router.push("/dao")
      }, 2000)
    } catch (error) {
      console.error("[v0] Error creating DAO:", error)
      toast({
        title: "DAO creation failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      })
    } finally {
      setIsCreating(false)
    }
  }

  if (created) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Card className="text-center py-12">
            <CardContent>
              <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">DAO Created Successfully!</h2>
              <p className="text-muted-foreground mb-6">Your research DAO is now live and ready for members</p>
              <Button onClick={() => router.push("/dao")}>View All DAOs</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Create Research DAO</h1>
          <p className="text-muted-foreground">Launch a decentralized research organization</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>DAO Details</CardTitle>
              <CardDescription>Provide information about your research DAO</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">DAO Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Quantum Research Collective"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Research Category *</Label>
                <Select
                  required
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quantum">Quantum Physics</SelectItem>
                    <SelectItem value="climate">Climate Science</SelectItem>
                    <SelectItem value="biotech">Biotechnology</SelectItem>
                    <SelectItem value="energy">Energy</SelectItem>
                    <SelectItem value="neuroscience">Neuroscience</SelectItem>
                    <SelectItem value="environmental">Environmental Science</SelectItem>
                    <SelectItem value="ai">AI & Machine Learning</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the mission and goals of your DAO"
                  rows={6}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="funding">Initial Treasury Funding (BNB)</Label>
                <Input
                  id="funding"
                  type="number"
                  placeholder="0.0"
                  step="0.01"
                  min="0"
                  value={formData.initialFunding}
                  onChange={(e) => setFormData({ ...formData, initialFunding: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">Optional: Seed the DAO treasury with initial funding</p>
              </div>

              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h3 className="font-semibold text-sm">DAO Features</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Decentralized governance with voting</li>
                  <li>• Treasury management</li>
                  <li>• Proposal creation and execution</li>
                  <li>• Member reputation system</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex gap-4">
            <Button type="submit" size="lg" disabled={isCreating || !isConnected} className="flex-1">
              {isCreating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating DAO...
                </>
              ) : !isConnected ? (
                "Connect Wallet to Create"
              ) : (
                "Create DAO"
              )}
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={() => router.push("/dao")}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
