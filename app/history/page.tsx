"use client"

import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, ExternalLink, Clock, User, Hash, TrendingUp } from "lucide-react"
import useSWR from "swr"
import Link from "next/link"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function HistoryPage() {
  const {
    data: historyData,
    error,
    isLoading,
  } = useSWR("/api/research/history", fetcher, {
    refreshInterval: 5000, // Auto-refresh every 5 seconds for real-time updates
    revalidateOnFocus: true,
  })

  const history = historyData?.data || []

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Research NFT History</h1>
          <p className="text-muted-foreground">
            Real-time feed of all research papers minted as NFTs on the blockchain
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total NFTs</p>
                  <p className="text-2xl font-bold text-primary">{history.length}</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today</p>
                  <p className="text-2xl font-bold text-primary">
                    {
                      history.filter((h: any) => {
                        const today = new Date().toDateString()
                        return new Date(h.timestamp).toDateString() === today
                      }).length
                    }
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Week</p>
                  <p className="text-2xl font-bold text-primary">
                    {
                      history.filter((h: any) => {
                        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                        return new Date(h.timestamp) > weekAgo
                      }).length
                    }
                  </p>
                </div>
                <Clock className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Researchers</p>
                  <p className="text-2xl font-bold text-primary">{new Set(history.map((h: any) => h.author)).size}</p>
                </div>
                <User className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Activity
              {!isLoading && (
                <Badge variant="outline" className="ml-auto">
                  Live Updates
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-24 bg-muted rounded-lg" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>Failed to load history. Please try again.</p>
              </div>
            ) : history.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No research papers minted yet.</p>
                <Button asChild className="mt-4">
                  <Link href="/research/submit">Submit First Research</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((item: any) => (
                  <div
                    key={item.id}
                    className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                            NFT #{item.tokenId}
                          </Badge>
                          <Badge variant="outline">{item.category}</Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(item.timestamp).toLocaleString()}
                          </span>
                        </div>

                        <h3 className="font-semibold text-lg mb-2">{item.title}</h3>

                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.abstract}</p>

                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <User className="h-4 w-4" />
                            <span className="font-mono">{item.author?.slice(0, 10)}...</span>
                          </div>

                          {item.txHash && (
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Hash className="h-4 w-4" />
                              <span className="font-mono">{item.txHash.slice(0, 10)}...</span>
                            </div>
                          )}

                          {item.ipfsHash && (
                            <a
                              href={`https://ipfs.io/ipfs/${item.ipfsHash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-primary hover:underline"
                            >
                              <ExternalLink className="h-4 w-4" />
                              View on IPFS
                            </a>
                          )}
                        </div>
                      </div>

                      <Button asChild variant="outline" size="sm">
                        <Link href={`/research/${item.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
