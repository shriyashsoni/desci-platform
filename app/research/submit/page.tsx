"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Upload, FileText, Loader2, CheckCircle2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useWallet } from "@/hooks/use-wallet"
import { mintResearchNFT } from "@/lib/web3"
import { useToast } from "@/hooks/use-toast"

export default function SubmitResearchPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    abstract: "",
    authors: "",
    keywords: "",
    fundingGoal: "",
  })
  const [txHash, setTxHash] = useState<string | null>(null)

  const { address, isConnected } = useWallet()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to submit research",
        variant: "destructive",
      })
      return
    }

    if (!file) {
      toast({
        title: "No file selected",
        description: "Please upload your research document",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Step 1: Upload file to IPFS
      const fileFormData = new FormData()
      fileFormData.append("file", file)

      const uploadResponse = await fetch("/api/ipfs/upload", {
        method: "POST",
        body: fileFormData,
      })

      if (!uploadResponse.ok) throw new Error("Failed to upload file to IPFS")

      const { ipfsHash: fileHash } = await uploadResponse.json()

      // Step 2: Upload metadata to IPFS
      const metadata = {
        name: formData.title,
        description: formData.abstract,
        category: formData.category,
        authors: formData.authors.split(",").map((a) => a.trim()),
        keywords: formData.keywords.split(",").map((k) => k.trim()),
        fileHash,
        fundingGoal: formData.fundingGoal,
      }

      const metadataResponse = await fetch("/api/ipfs/metadata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ metadata }),
      })

      if (!metadataResponse.ok) throw new Error("Failed to upload metadata")

      const { ipfsHash: metadataHash } = await metadataResponse.json()

      // Step 3: Mint NFT on blockchain
      const tx = await mintResearchNFT(metadataHash, formData.title)
      setTxHash(tx.hash)

      // Step 4: Save to backend
      await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...metadata,
          metadataHash,
          author: address,
          txHash: tx.hash,
        }),
      })

      await fetch("/api/research/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tokenId: tx.hash, // Use tx hash as temporary token ID
          title: formData.title,
          abstract: formData.abstract,
          category: formData.category,
          author: address,
          ipfsHash: fileHash,
          metadataHash,
          txHash: tx.hash,
        }),
      })

      toast({
        title: "Research submitted successfully!",
        description: "Your research has been minted as an NFT",
      })

      // Reset form
      setFormData({
        title: "",
        category: "",
        abstract: "",
        authors: "",
        keywords: "",
        fundingGoal: "",
      })
      setFile(null)
    } catch (error) {
      console.error("[v0] Error submitting research:", error)
      toast({
        title: "Submission failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (txHash) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Card className="text-center py-12">
            <CardContent>
              <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Research Submitted Successfully!</h2>
              <p className="text-muted-foreground mb-6">Your research has been minted as an NFT on the blockchain</p>
              <div className="bg-muted p-4 rounded-lg mb-6">
                <p className="text-sm text-muted-foreground mb-1">Transaction Hash</p>
                <p className="font-mono text-sm break-all">{txHash}</p>
              </div>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => setTxHash(null)}>Submit Another</Button>
                <Button variant="outline" asChild>
                  <a href="/research">View Research Library</a>
                </Button>
              </div>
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
          <h1 className="text-3xl font-bold mb-2">Submit Research</h1>
          <p className="text-muted-foreground">Publish your research as an NFT on the blockchain</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Research Details</CardTitle>
              <CardDescription>Provide information about your research paper</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter your research title"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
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
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Abstract */}
              <div className="space-y-2">
                <Label htmlFor="abstract">Abstract *</Label>
                <Textarea
                  id="abstract"
                  placeholder="Provide a brief summary of your research"
                  rows={6}
                  required
                  value={formData.abstract}
                  onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
                />
              </div>

              {/* Authors */}
              <div className="space-y-2">
                <Label htmlFor="authors">Authors</Label>
                <Input
                  id="authors"
                  placeholder="Enter author names (comma separated)"
                  value={formData.authors}
                  onChange={(e) => setFormData({ ...formData, authors: e.target.value })}
                />
              </div>

              {/* Keywords */}
              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input
                  id="keywords"
                  placeholder="Enter keywords (comma separated)"
                  value={formData.keywords}
                  onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                />
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <Label htmlFor="file">Research Document *</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                  <input
                    type="file"
                    id="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    required
                  />
                  <label htmlFor="file" className="cursor-pointer">
                    {file ? (
                      <div className="flex items-center justify-center gap-2">
                        <FileText className="h-8 w-8 text-primary" />
                        <div className="text-left">
                          <p className="font-medium">{file.name}</p>
                          <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                        <p className="text-xs text-muted-foreground mt-1">PDF, DOC, or DOCX (max 50MB)</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              {/* Funding Goal */}
              <div className="space-y-2">
                <Label htmlFor="funding">Funding Goal (Optional)</Label>
                <Input
                  id="funding"
                  type="number"
                  placeholder="Enter funding goal in USD"
                  value={formData.fundingGoal}
                  onChange={(e) => setFormData({ ...formData, fundingGoal: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">
                  Set a funding goal to enable community funding for your research
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex gap-4">
            <Button type="submit" size="lg" disabled={isSubmitting || !isConnected} className="flex-1">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Minting NFT...
                </>
              ) : !isConnected ? (
                "Connect Wallet to Submit"
              ) : (
                "Submit Research"
              )}
            </Button>
            <Button type="button" variant="outline" size="lg" disabled={isSubmitting}>
              Save Draft
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
