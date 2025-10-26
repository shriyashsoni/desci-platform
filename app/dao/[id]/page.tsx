"use client"

import { use, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Users, Coins, FileText, ThumbsUp, ThumbsDown, Clock, Loader2 } from "lucide-react"
import { useWallet } from "@/hooks/use-wallet"
import { voteOnProposal, createDAOProposal } from "@/lib/web3"
import { useToast } from "@/hooks/use-toast"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function DAODetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [isVoting, setIsVoting] = useState(false)
  const [isCreatingProposal, setIsCreatingProposal] = useState(false)
  const [newProposal, setNewProposal] = useState("")
  const { address, isConnected } = useWallet()
  const { toast } = useToast()

  const { data: proposals, mutate } = useSWR("/api/dao/proposals", fetcher)

  const handleVote = async (proposalId: string, support: boolean) => {
    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to vote",
        variant: "destructive",
      })
      return
    }

    setIsVoting(true)
    try {
      // Vote on blockchain
      await voteOnProposal(Number(proposalId), support)

      // Update backend
      await fetch(`/api/dao/proposals/${proposalId}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voter: address, support }),
      })

      toast({
        title: "Vote cast successfully!",
        description: `You voted ${support ? "for" : "against"} the proposal`,
      })

      mutate()
    } catch (error) {
      console.error("[v0] Error voting:", error)
      toast({
        title: "Vote failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      })
    } finally {
      setIsVoting(false)
    }
  }

  const handleCreateProposal = async () => {
    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to create a proposal",
        variant: "destructive",
      })
      return
    }

    if (!newProposal.trim()) {
      toast({
        title: "Invalid proposal",
        description: "Please enter a proposal description",
        variant: "destructive",
      })
      return
    }

    setIsCreatingProposal(true)
    try {
      // Create proposal on blockchain
      await createDAOProposal(newProposal)

      // Save to backend
      await fetch("/api/dao/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          daoId: id,
          daoName: `Research DAO #${id}`,
          description: newProposal,
          proposer: address,
        }),
      })

      toast({
        title: "Proposal created!",
        description: "Your proposal has been submitted for voting",
      })

      setNewProposal("")
      mutate()
    } catch (error) {
      console.error("[v0] Error creating proposal:", error)
      toast({
        title: "Proposal creation failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      })
    } finally {
      setIsCreatingProposal(false)
    }
  }

  const daoProposals = proposals?.filter((p: any) => p.daoId === id) || []

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* DAO Header */}
        <div className="mb-8">
          <Badge className="mb-4" variant="secondary">
            Quantum Physics
          </Badge>
          <h1 className="text-3xl font-bold mb-2">Research DAO #{id}</h1>
          <p className="text-muted-foreground">
            Decentralized research organization focused on advancing scientific knowledge
          </p>
        </div>

        {/* DAO Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">234</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Treasury</CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$125,000</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Proposals</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{daoProposals.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Your Voting Power</CardTitle>
              <ThumbsUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,250</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Proposals List */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Proposals</CardTitle>
                <CardDescription>Vote on proposals to shape the future of this DAO</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {daoProposals.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No proposals yet</p>
                  </div>
                ) : (
                  daoProposals.map((proposal: any) => {
                    const totalVotes = proposal.votesFor + proposal.votesAgainst
                    const forPercentage = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0

                    return (
                      <Card key={proposal.id} className="border-2">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge
                                  variant={
                                    proposal.status === "active"
                                      ? "default"
                                      : proposal.status === "passed"
                                        ? "secondary"
                                        : "destructive"
                                  }
                                >
                                  {proposal.status}
                                </Badge>
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {new Date(proposal.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="text-sm leading-relaxed">{proposal.description}</p>
                              <p className="text-xs text-muted-foreground mt-2">
                                Proposed by {proposal.proposer?.slice(0, 10)}...
                              </p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {/* Voting Progress */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-1 text-green-500">
                                <ThumbsUp className="h-4 w-4" />
                                For: {proposal.votesFor}
                              </span>
                              <span className="flex items-center gap-1 text-red-500">
                                <ThumbsDown className="h-4 w-4" />
                                Against: {proposal.votesAgainst}
                              </span>
                            </div>
                            <Progress value={forPercentage} className="h-2" />
                            <p className="text-xs text-muted-foreground text-center">
                              {forPercentage.toFixed(1)}% in favor
                            </p>
                          </div>

                          {/* Vote Buttons */}
                          {proposal.status === "active" && (
                            <div className="flex gap-2">
                              <Button
                                className="flex-1 bg-transparent"
                                variant="outline"
                                onClick={() => handleVote(proposal.id, true)}
                                disabled={isVoting || !isConnected}
                              >
                                <ThumbsUp className="mr-2 h-4 w-4" />
                                Vote For
                              </Button>
                              <Button
                                className="flex-1 bg-transparent"
                                variant="outline"
                                onClick={() => handleVote(proposal.id, false)}
                                disabled={isVoting || !isConnected}
                              >
                                <ThumbsDown className="mr-2 h-4 w-4" />
                                Vote Against
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })
                )}
              </CardContent>
            </Card>
          </div>

          {/* Create Proposal */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Create Proposal</CardTitle>
                <CardDescription>Submit a new proposal for the DAO to vote on</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="proposal">Proposal Description</Label>
                  <Textarea
                    id="proposal"
                    placeholder="Describe your proposal..."
                    rows={6}
                    value={newProposal}
                    onChange={(e) => setNewProposal(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={handleCreateProposal}
                  disabled={isCreatingProposal || !isConnected || !newProposal.trim()}
                >
                  {isCreatingProposal ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Submit Proposal"
                  )}
                </Button>
                {!isConnected && (
                  <p className="text-xs text-muted-foreground text-center">Connect your wallet to create proposals</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
