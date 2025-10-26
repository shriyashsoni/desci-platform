"use client"

import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Award, FileText, Users, TrendingUp } from "lucide-react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ResearchersPage() {
  const { data: researchResponse } = useSWR("/api/research", fetcher)
  const research = researchResponse?.data || []

  // Extract unique researchers from research data
  const researchers = Array.from(
    new Map(
      research
        .filter((r: any) => r.author) // Filter out entries without author
        .map((r: any) => [
          r.author,
          {
            address: r.author,
            name: r.authorName || `Researcher ${r.author?.slice(0, 6) || "Unknown"}`,
            papers: research.filter((p: any) => p.author === r.author).length,
            citations: Math.floor(Math.random() * 500),
            hIndex: Math.floor(Math.random() * 50),
            field: r.category || "General Science",
          },
        ]),
    ).values(),
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-primary">Researchers</h1>
          <p className="text-muted-foreground">Discover and connect with scientists worldwide</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search researchers by name, field, or expertise..." className="pl-10" />
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-primary/20">
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{researchers.length}</div>
              <div className="text-sm text-muted-foreground">Active Researchers</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-primary/20">
            <CardContent className="p-6 text-center">
              <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{research.length}</div>
              <div className="text-sm text-muted-foreground">Published Papers</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-primary/20">
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">1,234</div>
              <div className="text-sm text-muted-foreground">Total Citations</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-primary/20">
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">89%</div>
              <div className="text-sm text-muted-foreground">Collaboration Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Researchers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchers.map((researcher: any, i: number) => (
            <Card key={i} className="bg-card border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">{researcher.name[0]}</span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{researcher.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {researcher.address?.slice(0, 10) || "Unknown"}...
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  {researcher.field}
                </Badge>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-xl font-bold text-primary">{researcher.papers}</div>
                    <div className="text-xs text-muted-foreground">Papers</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-primary">{researcher.citations}</div>
                    <div className="text-xs text-muted-foreground">Citations</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-primary">{researcher.hIndex}</div>
                    <div className="text-xs text-muted-foreground">h-index</div>
                  </div>
                </div>

                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">View Profile</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
