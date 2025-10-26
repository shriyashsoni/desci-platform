import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Coins, Shield, Network, Zap } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function WhitepaperPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="container mx-auto px-4 py-12 flex-1">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            <span className="text-primary">DeSci Platform</span> Whitepaper
          </h1>
          <p className="text-xl text-muted-foreground text-balance">
            Technical Documentation & Architecture on BNB Chain
          </p>
          <p className="text-sm text-muted-foreground mt-2">Version 1.0 | Last Updated: January 2025</p>
        </div>

        {/* Abstract */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">Abstract</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              DeSci Platform is a decentralized autonomous research platform built on{" "}
              <span className="text-primary font-semibold">BNB Chain</span> that revolutionizes scientific research
              through blockchain technology, smart contracts, and AI-powered collaboration tools.
            </p>
            <p>
              This whitepaper outlines the technical architecture, tokenomics, governance model, and implementation
              details of our platform designed to eliminate traditional barriers in scientific publishing and funding.
            </p>
          </CardContent>
        </Card>

        {/* Problem Statement */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">1. Problem Statement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p className="font-semibold text-foreground">Current challenges in scientific research:</p>
            <ul className="space-y-2 list-none">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>High publication costs and paywalls limiting access to knowledge</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Lengthy peer review processes delaying scientific progress</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Centralized funding controlled by few institutions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Lack of transparency in research funding and review processes</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Limited incentives for peer reviewers and replication studies</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Technical Architecture */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Code className="h-7 w-7 text-primary" />
              2. Technical Architecture
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground">
            <div>
              <h3 className="font-semibold text-foreground text-lg mb-3">2.1 Blockchain Layer - BNB Chain</h3>
              <p className="mb-3">
                Built on <span className="text-primary font-semibold">BNB Chain</span> (formerly Binance Smart Chain),
                our platform leverages its high-performance infrastructure:
              </p>
              <ul className="space-y-2 list-none ml-4">
                <li className="flex items-start gap-3">
                  <span className="text-primary">→</span>
                  <span>
                    <strong className="text-foreground">Network:</strong> BNB Chain Mainnet
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">→</span>
                  <span>
                    <strong className="text-foreground">Consensus:</strong> Proof of Staked Authority (PoSA)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">→</span>
                  <span>
                    <strong className="text-foreground">Block Time:</strong> ~3 seconds
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">→</span>
                  <span>
                    <strong className="text-foreground">Gas Fees:</strong> ~$0.10-0.50 per transaction
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">→</span>
                  <span>
                    <strong className="text-foreground">Smart Contracts:</strong> Solidity 0.8.20+
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground text-lg mb-3">2.2 Smart Contract Architecture</h3>
              <div className="space-y-3">
                <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                  <h4 className="font-semibold text-foreground mb-2">ResearchNFT.sol</h4>
                  <p className="text-sm">
                    ERC-721 compliant contract for minting research papers as NFTs with metadata stored on IPFS
                  </p>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                  <h4 className="font-semibold text-foreground mb-2">FundingContract.sol</h4>
                  <p className="text-sm">
                    Manages crowdfunding campaigns with milestone-based fund release and refund mechanisms
                  </p>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                  <h4 className="font-semibold text-foreground mb-2">DeSciDAO.sol</h4>
                  <p className="text-sm">
                    Governance contract enabling proposal creation, voting, and execution with timelock
                  </p>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                  <h4 className="font-semibold text-foreground mb-2">ReputationToken.sol</h4>
                  <p className="text-sm">
                    ERC-20 token rewarding quality contributions, peer reviews, and community engagement
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground text-lg mb-3">2.3 Storage Layer</h3>
              <p className="mb-2">Hybrid storage approach for optimal performance and decentralization:</p>
              <ul className="space-y-2 list-none ml-4">
                <li className="flex items-start gap-3">
                  <span className="text-primary">→</span>
                  <span>
                    <strong className="text-foreground">IPFS:</strong> Research papers, datasets, and large files
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">→</span>
                  <span>
                    <strong className="text-foreground">BNB Chain:</strong> Metadata, ownership, and transaction records
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">→</span>
                  <span>
                    <strong className="text-foreground">Pinata:</strong> IPFS pinning service for reliability
                  </span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Tokenomics */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Coins className="h-7 w-7 text-primary" />
              3. Tokenomics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground">
            <div>
              <h3 className="font-semibold text-foreground text-lg mb-3">3.1 Token Types</h3>
              <div className="space-y-3">
                <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                  <h4 className="font-semibold text-primary mb-2">RESEARCH Token (Utility)</h4>
                  <ul className="space-y-1 text-sm list-none">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Used for platform transactions and governance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Required for submitting research and creating DAOs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Total Supply: 1,000,000,000 tokens</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                  <h4 className="font-semibold text-primary mb-2">REPUTATION Token (Non-transferable)</h4>
                  <ul className="space-y-1 text-sm list-none">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Earned through quality contributions and peer reviews</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Determines voting power in governance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Cannot be transferred or sold</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground text-lg mb-3">3.2 Token Distribution</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 bg-background/50 rounded border border-primary/10">
                  <span>Community & Rewards</span>
                  <span className="font-semibold text-primary">40%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background/50 rounded border border-primary/10">
                  <span>Development Team</span>
                  <span className="font-semibold text-primary">20%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background/50 rounded border border-primary/10">
                  <span>Ecosystem Fund</span>
                  <span className="font-semibold text-primary">15%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background/50 rounded border border-primary/10">
                  <span>Public Sale</span>
                  <span className="font-semibold text-primary">15%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background/50 rounded border border-primary/10">
                  <span>Advisors & Partners</span>
                  <span className="font-semibold text-primary">10%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Governance */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Shield className="h-7 w-7 text-primary" />
              4. Governance Model
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              DeSci Platform implements a hybrid governance model combining token-weighted voting with reputation-based
              influence:
            </p>
            <div className="space-y-3">
              <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                <h4 className="font-semibold text-foreground mb-2">Proposal Creation</h4>
                <p className="text-sm">Requires minimum 10,000 RESEARCH tokens or 1,000 REPUTATION tokens</p>
              </div>
              <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                <h4 className="font-semibold text-foreground mb-2">Voting Power</h4>
                <p className="text-sm">Calculated as: (RESEARCH tokens × 0.6) + (REPUTATION tokens × 0.4)</p>
              </div>
              <div className="bg-background/50 p-4 rounded-lg border border-primary/10">
                <h4 className="font-semibold text-foreground mb-2">Execution</h4>
                <p className="text-sm">48-hour timelock after proposal passes with 51% majority</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Network className="h-7 w-7 text-primary" />
              5. Security & Audits
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Security is paramount in our platform design:</p>
            <ul className="space-y-2 list-none">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Smart contracts audited by leading security firms</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Multi-signature wallets for treasury management</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Timelock mechanisms for governance execution</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Bug bounty program with rewards up to $100,000</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Regular security assessments and penetration testing</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Roadmap */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Zap className="h-7 w-7 text-primary" />
              6. Roadmap
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-primary mb-2">Q1 2025 - Platform Launch</h4>
                <ul className="space-y-1 text-sm list-none ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>Smart contract deployment on BNB Chain</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>Research NFT minting and marketplace</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>Basic DAO functionality</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Q2 2025 - Enhanced Features</h4>
                <ul className="space-y-1 text-sm list-none ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>AI-powered research matching and recommendations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>Advanced funding mechanisms with milestones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>Peer review incentive system</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Q3 2025 - Ecosystem Growth</h4>
                <ul className="space-y-1 text-sm list-none ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>Cross-chain bridge to Ethereum and other networks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>Mobile application launch</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>Integration with academic institutions</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Q4 2025 - Global Expansion</h4>
                <ul className="space-y-1 text-sm list-none ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>Multi-language support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>Partnerships with major research institutions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>Launch of DeSci grants program</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conclusion */}
        <Card className="bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">7. Conclusion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              DeSci Platform represents a paradigm shift in scientific research, leveraging the power of{" "}
              <span className="text-primary font-semibold">BNB Chain</span> to create a transparent, collaborative, and
              incentivized ecosystem.
            </p>
            <p>
              By combining blockchain technology, smart contracts, and AI-powered tools, we're building the future of
              decentralized science where researchers are fairly compensated, knowledge is freely accessible, and
              innovation thrives without traditional barriers.
            </p>
            <p className="text-sm pt-4 border-t border-primary/20">
              For more information, contact us at: <span className="text-primary">team@desci-platform.io</span>
            </p>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
