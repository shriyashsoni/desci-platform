import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArrowRight, Beaker, Users, Coins, Vote, Shield, Zap, Globe } from "lucide-react"
import { BNB3DScene } from "@/components/bnb-3d-scene"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section with 3D */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/png-transparent-bnb-cryptocurrencies-icon-9XxOsqtyma6cvFLgzmHNIY7KIlMr2H.png"
                alt="BNB Chain"
                width={20}
                height={20}
                className="rounded-full"
              />
              <span className="text-sm font-medium text-primary">Powered by BNB Chain</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance leading-tight">
              Decentralized
              <br />
              <span className="text-primary">Science</span>
              <br />
              Platform
            </h1>

            <p className="text-xl text-muted-foreground text-balance leading-relaxed max-w-xl">
              Publish research as NFTs, secure funding through DAOs, and collaborate with scientists worldwide on the
              BNB Chain blockchain.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="text-lg px-8 py-6" asChild>
                <Link href="/dashboard">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent" asChild>
                <Link href="/research">Explore Research</Link>
              </Button>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Fast</span>
                </div>
                <p className="text-sm text-muted-foreground">Lightning-fast transactions on BNB Chain</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Secure</span>
                </div>
                <p className="text-sm text-muted-foreground">Immutable research records</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Global</span>
                </div>
                <p className="text-sm text-muted-foreground">Worldwide collaboration</p>
              </div>
            </div>
          </div>

          {/* Right 3D Scene */}
          <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border border-primary/20 bg-gradient-to-br from-background to-primary/5">
            <BNB3DScene />

            {/* Overlay Stats */}
            <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
              <Card className="bg-background/80 backdrop-blur-md border-primary/20">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-primary">1,234</div>
                  <div className="text-xs text-muted-foreground">Research NFTs</div>
                </CardContent>
              </Card>
              <Card className="bg-background/80 backdrop-blur-md border-primary/20">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-primary">$2.4M</div>
                  <div className="text-xs text-muted-foreground">Total Funding</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary">1,234</div>
              <div className="text-sm text-muted-foreground mt-1">Research Papers</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary">89</div>
              <div className="text-sm text-muted-foreground mt-1">Active DAOs</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary">$2.4M</div>
              <div className="text-sm text-muted-foreground mt-1">Funding Raised</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary">5,678</div>
              <div className="text-sm text-muted-foreground mt-1">Researchers</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A complete platform for decentralized scientific research and collaboration on BNB Chain
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Beaker className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Publish Research</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Mint your research as NFTs with immutable proof of authorship and timestamp on the blockchain.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Coins className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Secure Funding</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Get your research funded through transparent, decentralized funding mechanisms.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Join DAOs</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Collaborate with research communities and participate in decentralized governance.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Vote className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Vote & Govern</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Participate in proposal voting and help shape the future of scientific research.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join the decentralized science revolution and start publishing your research today.
            </p>
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Launch Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
