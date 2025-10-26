"use client"

import { use, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Eye, Heart, Download, Share2, Coins, ExternalLink, User, Calendar, Tag, Loader2 } from "lucide-react"
import { useWallet } from "@/hooks/use-wallet"
import { contributeToCampaign } from "@/lib/web3"
import { useToast } from "@/hooks/use-toast"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ResearchDetailPage({
  params,
}: {
  params: { id: string } | Promise<{ id: string }>
}) {
  // Handle both sync and async params
  const resolvedParams = params instanceof Promise ? use(params) : params
  const { id } = resolvedParams

  const [fundingAmount, setFundingAmount] = useState("")
  const [isFunding, setIsFunding] = useState(false)
  const { address, isConnected } = useWallet()
  const { toast } = useToast()

  const { data: research, isLoading } = useSWR(`/api/research/${id}`, fetcher)

  const handleFund = async () => {
    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to fund research",
        variant: "destructive",
      })
      return
    }

    if (!fundingAmount || Number.parseFloat(fundingAmount) <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid funding amount",
        variant: "destructive",
      })
      return
    }

    setIsFunding(true)
    try {
      // Contribute on blockchain
      await contributeToCampaign(Number(id), fundingAmount)

      toast({
        title: "Funding successful!",
        description: `You contributed ${fundingAmount} BNB to this research`,
      })

      setFundingAmount("")
    } catch (error) {
      console.error("[v0] Error funding research:", error)
      toast({
        title: "Funding failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      })
    } finally {
      setIsFunding(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </div>
    )
  }

  if (!research) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <Card className="text-center py-12">
            <CardContent>
              <h2 className="text-2xl font-bold mb-2">Research Not Found</h2>
              <p className="text-muted-foreground">The research paper you're looking for doesn't exist</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const fundingProgress = research.fundingGoal ? ((research.fundingRaised || 0) / research.fundingGoal) * 100 : 0

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <Card>
              <CardHeader>
                <Badge className="w-fit mb-4" variant="secondary">
                  {research.category}
                </Badge>
                <h1 className="text-3xl font-bold mb-4 leading-tight">{research.name}</h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {research.author?.slice(0, 10)}...
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(research.createdAt).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {research.views || 0} views
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {research.likes || 0} likes
                  </span>
                </div>
              </CardHeader>
            </Card>

            {/* Abstract */}
            <Card>
              <CardHeader>
                <CardTitle>Abstract</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{research.description}</p>
              </CardContent>
            </Card>

            {/* Metadata */}
            <Card>
              <CardHeader>
                <CardTitle>Research Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {research.authors && research.authors.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Authors</h3>
                    <div className="flex flex-wrap gap-2">
                      {research.authors.map((author: string, i: number) => (
                        <Badge key={i} variant="outline">
                          {author}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {research.keywords && research.keywords.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Tag className="h-4 w-4" />
                      Keywords
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {research.keywords.map((keyword: string, i: number) => (
                        <Badge key={i} variant="secondary">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {research.metadataHash && (
                  <div>
                    <h3 className="font-semibold mb-2">IPFS Hash</h3>
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-muted px-2 py-1 rounded flex-1 overflow-x-auto">
                        {research.metadataHash}
                      </code>
                      <Button size="sm" variant="ghost" asChild>
                        <a
                          href={`https://ipfs.io/ipfs/${research.metadataHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                  <Button variant="outline">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                  <Button variant="outline">
                    <Heart className="mr-2 h-4 w-4" />
                    Like
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Funding Card */}
            {research.fundingGoal && (
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Coins className="h-5 w-5" />
                    Fund This Research
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Raised</span>
                      <span className="font-semibold">${research.fundingRaised || 0}</span>
                    </div>
                    <Progress value={fundingProgress} className="h-2" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Goal</span>
                      <span className="font-semibold">${research.fundingGoal}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">Contribution Amount (BNB)</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.1"
                      step="0.01"
                      min="0"
                      value={fundingAmount}
                      onChange={(e) => setFundingAmount(e.target.value)}
                    />
                  </div>

                  <Button className="w-full" onClick={handleFund} disabled={isFunding || !isConnected}>
                    {isFunding ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Coins className="mr-2 h-4 w-4" />
                        Contribute Now
                      </>
                    )}
                  </Button>

                  {!isConnected && (
                    <p className="text-xs text-muted-foreground text-center">Connect your wallet to contribute</p>
                  )}

                  <div className="pt-4 border-t space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contributors</span>
                      <span className="font-medium">{research.contributors || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Days Remaining</span>
                      <span className="font-medium">45</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Author Card */}
            <Card>
              <CardHeader>
                <CardTitle>About the Author</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{research.author?.slice(0, 10)}...</p>
                    <p className="text-xs text-muted-foreground">Researcher</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  View Profile
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
