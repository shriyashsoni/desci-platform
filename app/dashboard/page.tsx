"use client"

import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Users, Coins, TrendingUp, Plus, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useWallet } from "@/hooks/use-wallet"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function DashboardPage() {
  const { address, isConnected } = useWallet()

  const { data: profile, isLoading: profileLoading } = useSWR(
    address ? `/api/user/profile?address=${address}` : null,
    fetcher,
  )

  const { data: researchResponse } = useSWR("/api/research", fetcher)
  const { data: daosResponse } = useSWR("/api/dao/proposals", fetcher)

  const research = researchResponse?.data || []
  const daos = daosResponse?.data || []

  // Calculate user stats
  const userResearch = research.filter((r: any) => r.author === address)
  const totalViews = userResearch.reduce((sum: number, r: any) => sum + (r.views || 0), 0)
  const totalFunding = userResearch.reduce((sum: number, r: any) => sum + (r.fundingRaised || 0), 0)
  // </CHANGE>

  if (!isConnected) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <Card className="text-center py-12">
            <CardContent>
              <h2 className="text-2xl font-bold mb-2">Connect Your Wallet</h2>
              <p className="text-muted-foreground mb-6">Please connect your wallet to view your dashboard</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back to your research hub</p>
          </div>
          <Button asChild>
            <Link href="/research/submit">
              <Plus className="mr-2 h-4 w-4" />
              Submit Research
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Your Research</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userResearch.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-primary">Published</span> on blockchain
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">DAO Memberships</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile?.daoMemberships || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-primary">Active</span> communities
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Funding Received</CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalFunding.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-primary">Total</span> raised
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Views</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-primary">Across</span> all research
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Research */}
          <Card>
            <CardHeader>
              <CardTitle>Your Recent Research</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {userResearch.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">No research submitted yet</p>
                  <Button asChild size="sm">
                    <Link href="/research/submit">Submit Your First Research</Link>
                  </Button>
                </div>
              ) : (
                <>
                  {userResearch.slice(0, 3).map((item: any, i: number) => (
                    <div
                      key={i}
                      className="flex items-start justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium mb-1 text-sm">{item.title}</h4>
                        <p className="text-xs text-muted-foreground">
                          {item.views || 0} views • {item.likes || 0} likes
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" className="shrink-0">
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  {/* </CHANGE> */}
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/research">View All Research</Link>
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          {/* Active DAOs */}
          <Card>
            <CardHeader>
              <CardTitle>Your DAOs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {daos && daos.length > 0 ? (
                <>
                  {daos.slice(0, 3).map((item: any, i: number) => (
                    <div
                      key={i}
                      className="flex items-start justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium mb-1 text-sm">{item.daoName || "Research DAO"}</h4>
                        <p className="text-xs text-muted-foreground">
                          {item.votesFor + item.votesAgainst} votes • {item.status}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" className="shrink-0">
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/dao">View All DAOs</Link>
                  </Button>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">Not a member of any DAOs yet</p>
                  <Button asChild size="sm">
                    <Link href="/dao">Explore DAOs</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
