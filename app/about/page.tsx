import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Beaker, Users, Globe, Zap, Shield, TrendingUp } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="container mx-auto px-4 py-12 flex-1">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            About <span className="text-primary">DeSci Platform</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance">
            Revolutionizing scientific research through decentralized technology on BNB Chain
          </p>
        </div>

        {/* Mission Section */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              DeSci Platform is pioneering the future of scientific research by leveraging blockchain technology to
              create a transparent, collaborative, and incentivized ecosystem for researchers worldwide.
            </p>
            <p>
              Built on <span className="text-primary font-semibold">BNB Chain</span>, we provide a decentralized
              infrastructure that eliminates traditional barriers in scientific publishing, funding, and collaboration.
            </p>
          </CardContent>
        </Card>

        {/* Core Values */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Decentralization</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              No single entity controls the platform. Research is owned by creators and governed by the community.
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Transparency</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              All research, reviews, and funding decisions are recorded on-chain for complete transparency.
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Collaboration</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Connect with researchers globally, form DAOs, and collaborate on groundbreaking projects.
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Fair Incentives</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Researchers earn tokens for contributions, reviews, and quality research through our reputation system.
            </CardContent>
          </Card>
        </div>

        {/* Why BNB Chain */}
        <Card className="mb-8 bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Zap className="h-7 w-7 text-primary" />
              Why BNB Chain?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              We chose <span className="text-primary font-semibold">BNB Chain</span> as our blockchain infrastructure
              for several key reasons:
            </p>
            <ul className="space-y-3 list-none">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">Low Transaction Costs:</strong> Affordable gas fees make it
                  accessible for researchers worldwide
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">High Performance:</strong> Fast block times ensure quick
                  transactions and smooth user experience
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">EVM Compatible:</strong> Seamless integration with existing
                  Ethereum tools and smart contracts
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">Growing Ecosystem:</strong> Access to a vibrant community and
                  extensive DeFi infrastructure
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">Sustainability:</strong> Energy-efficient Proof of Staked
                  Authority consensus mechanism
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Platform Features */}
        <Card className="bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Beaker className="h-7 w-7 text-primary" />
              Platform Features
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <div className="grid gap-4">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Research NFTs</h3>
                <p>Publish research as NFTs with immutable proof of authorship and timestamp on BNB Chain</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Decentralized Funding</h3>
                <p>Crowdfund research projects directly from the community without intermediaries</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">DAO Governance</h3>
                <p>Create and join research DAOs to collectively make decisions and allocate resources</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Reputation System</h3>
                <p>Earn reputation tokens for quality contributions, peer reviews, and community engagement</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">AI-Powered Matching</h3>
                <p>Connect with collaborators and find relevant research using advanced AI algorithms</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
