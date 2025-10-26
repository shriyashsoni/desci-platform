"use client"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, FileText, Coins, Plus, ArrowUpRight, Loader2 } from "lucide-react"
import Link from "next/link"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function DAOPage() {
  const { data: daosResponse, isLoading } = useSWR("/api/dao/proposals", fetcher)

  const proposals = daosResponse?.data || []

  // Group proposals by DAO (simplified - in production you'd have a separate DAOs endpoint)
  const daoList = proposals.reduce((acc: any[], proposal: any) => {
    const existingDAO = acc.find((d) => d.name === proposal.daoName)
    if (existingDAO) {
      existingDAO.proposals++
    } else {
      acc.push({
        id: proposal.daoId || acc.length + 1,
        name: proposal.daoName || "Research DAO",
        description: proposal.description || "Decentralized research organization",
        members: Math.floor(Math.random() * 500) + 50,
        proposals: 1,
        treasury: `$${Math.floor(Math.random() * 200000) + 50000}`,
        category: proposal.category || "General Research",
      })
    }
    return acc
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Research DAOs</h1>
            <p className="text-muted-foreground">
              Join decentralized research communities and participate in governance
            </p>
          </div>
          <Button asChild>
            <Link href="/dao/create">
              <Plus className="mr-2 h-4 w-4" />
              Create DAO
            </Link>
          </Button>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {/* DAO Grid */}
        {!isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {daoList.map((dao: any) => (
              <Card key={dao.id} className="flex flex-col hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Badge className="w-fit mb-2" variant="secondary">
                    {dao.category}
                  </Badge>
                  <CardTitle className="text-xl leading-tight">{dao.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{dao.description}</p>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="text-lg font-semibold">{dao.members}</div>
                      <div className="text-xs text-muted-foreground">Members</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="text-lg font-semibold">{dao.proposals}</div>
                      <div className="text-xs text-muted-foreground">Proposals</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Coins className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="text-lg font-semibold">{dao.treasury}</div>
                      <div className="text-xs text-muted-foreground">Treasury</div>
                    </div>
                  </div>

                  <Button className="w-full bg-transparent" variant="outline" asChild>
                    <Link href={`/dao/${dao.id}`}>
                      View DAO
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && daoList.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No DAOs found</p>
            <Button asChild>
              <Link href="/dao/create">Create the First DAO</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
