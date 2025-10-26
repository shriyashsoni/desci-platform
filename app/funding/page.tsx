import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Coins, TrendingUp, Users, Clock } from "lucide-react"

const mockFundingProjects = [
  {
    id: 1,
    title: "Quantum Computing Applications in Drug Discovery",
    author: "0x742d...5f3a",
    category: "Quantum Physics",
    raised: 25000,
    goal: 50000,
    backers: 45,
    daysLeft: 23,
  },
  {
    id: 2,
    title: "Machine Learning for Climate Prediction Models",
    author: "0x8a3c...2d1b",
    category: "Climate Science",
    raised: 37000,
    goal: 75000,
    backers: 67,
    daysLeft: 15,
  },
  {
    id: 3,
    title: "CRISPR Gene Editing: New Therapeutic Approaches",
    author: "0x5e9f...8c4d",
    category: "Biotechnology",
    raised: 45000,
    goal: 100000,
    backers: 89,
    daysLeft: 30,
  },
  {
    id: 4,
    title: "Sustainable Energy Storage Solutions",
    author: "0x1b7e...9a2f",
    category: "Energy",
    raised: 18500,
    goal: 60000,
    backers: 34,
    daysLeft: 18,
  },
  {
    id: 5,
    title: "Neural Interface Technology for Prosthetics",
    author: "0x9c4a...3e8b",
    category: "Neuroscience",
    raised: 32000,
    goal: 80000,
    backers: 56,
    daysLeft: 27,
  },
  {
    id: 6,
    title: "Microplastic Detection in Ocean Ecosystems",
    author: "0x6d2f...7b1c",
    category: "Environmental Science",
    raised: 9500,
    goal: 40000,
    backers: 23,
    daysLeft: 12,
  },
]

export default function FundingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Research Funding</h1>
          <p className="text-muted-foreground">
            Support groundbreaking research projects with transparent, decentralized funding
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Coins className="h-4 w-4" />
                <span className="text-sm">Total Raised</span>
              </div>
              <div className="text-2xl font-bold">$2.4M</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">Active Projects</span>
              </div>
              <div className="text-2xl font-bold">156</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Users className="h-4 w-4" />
                <span className="text-sm">Total Backers</span>
              </div>
              <div className="text-2xl font-bold">3,421</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm">Avg. Time to Fund</span>
              </div>
              <div className="text-2xl font-bold">18 days</div>
            </CardContent>
          </Card>
        </div>

        {/* Funding Projects */}
        <div className="grid md:grid-cols-2 gap-6">
          {mockFundingProjects.map((project) => {
            const progress = (project.raised / project.goal) * 100

            return (
              <Card key={project.id} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <Badge variant="secondary">{project.category}</Badge>
                    <Badge variant="outline" className="shrink-0">
                      <Clock className="h-3 w-3 mr-1" />
                      {project.daysLeft}d left
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight line-clamp-2">{project.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">by {project.author}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">
                        ${project.raised.toLocaleString()} / ${project.goal.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{progress.toFixed(0)}% funded</span>
                      <span>{project.backers} backers</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1">
                      <Coins className="mr-2 h-4 w-4" />
                      Fund Project
                    </Button>
                    <Button variant="outline">Details</Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
