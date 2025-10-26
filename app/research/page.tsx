"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Eye, Heart, Coins, Loader2, Sparkles } from "lucide-react"
import Link from "next/link"
import { useWallet } from "@/hooks/use-wallet"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ResearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const { address } = useWallet()

  const { data: researchResponse, isLoading } = useSWR("/api/research", fetcher)

  const { data: recommendations } = useSWR(address ? `/api/ai/recommend/research?userId=${address}` : null, fetcher)

  const research = researchResponse?.data || []

  const filteredResearch =
    research?.filter(
      (paper: any) =>
        paper.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        paper.abstract?.toLowerCase().includes(searchQuery.toLowerCase()),
    ) || []

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Research Library</h1>
            <p className="text-muted-foreground">Discover cutting-edge scientific research</p>
          </div>
          <Button asChild>
            <Link href="/research/submit">Submit Research</Link>
          </Button>
        </div>

        {recommendations && recommendations.length > 0 && (
          <Card className="mb-8 bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Recommended for You</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {recommendations.slice(0, 3).map((paper: any) => (
                  <div key={paper.id} className="p-4 bg-background rounded-lg border">
                    <Badge className="mb-2" variant="secondary">
                      {paper.category}
                    </Badge>
                    <h3 className="font-semibold text-sm mb-1 line-clamp-2">{paper.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{paper.abstract}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search research papers..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="md:w-auto bg-transparent">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {/* Research Grid */}
        {!isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResearch.map((paper: any) => (
              <Card key={paper.id} className="flex flex-col hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Badge className="w-fit mb-2" variant="secondary">
                    {paper.category}
                  </Badge>
                  <h3 className="font-semibold text-lg leading-tight line-clamp-2">{paper.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    by {paper.authors?.[0] || paper.walletAddress?.slice(0, 10) + "..."}
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{paper.abstract}</p>
                  {paper.fundingGoal && paper.fundingGoal > 0 && (
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Funding Progress</span>
                        <span className="font-medium text-foreground">
                          ${paper.funding || 0} / ${paper.fundingGoal}
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{
                            width: `${Math.min(((paper.funding || 0) / paper.fundingGoal) * 100, 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {paper.views || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {paper.likes || 0}
                    </span>
                  </div>
                  <Button size="sm" variant="ghost">
                    <Coins className="mr-2 h-4 w-4" />
                    Fund
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && filteredResearch.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No research papers found</p>
          </div>
        )}
      </div>
    </div>
  )
}
