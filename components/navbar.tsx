"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, LayoutDashboard, FileText, Users, Coins, UserCircle, Info, BookOpen, History } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { WalletButton } from "@/components/wallet-button"
import { useWallet } from "@/hooks/use-wallet"
import Image from "next/image"

export function Navbar() {
  const { isConnected } = useWallet()

  return (
    <nav className="border-b border-border bg-black/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-pulse" />
            <Image
              src="/desci-logo.png"
              alt="Decentralized Science"
              width={48}
              height={48}
              className="h-12 w-12 rounded-full border-2 border-primary relative z-10"
            />
          </div>
          <span className="text-xl font-bold text-primary">DeSci</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild className="text-foreground hover:text-primary">
            <Link href="/about" className="flex items-center gap-2">
              <Info className="h-4 w-4" />
              About
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="text-foreground hover:text-primary">
            <Link href="/whitepaper" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Whitepaper
            </Link>
          </Button>

          {isConnected && (
            <>
              <Button variant="ghost" size="sm" asChild className="text-foreground hover:text-primary">
                <Link href="/dashboard" className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="text-foreground hover:text-primary">
                <Link href="/research" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Research
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="text-foreground hover:text-primary">
                <Link href="/history" className="flex items-center gap-2">
                  <History className="h-4 w-4" />
                  History
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="text-foreground hover:text-primary">
                <Link href="/dao" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  DAOs
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="text-foreground hover:text-primary">
                <Link href="/funding" className="flex items-center gap-2">
                  <Coins className="h-4 w-4" />
                  Funding
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="text-foreground hover:text-primary">
                <Link href="/researchers" className="flex items-center gap-2">
                  <UserCircle className="h-4 w-4" />
                  Researchers
                </Link>
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <WalletButton />
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-black border-primary/20">
              <div className="flex flex-col gap-2 mt-8">
                <Button variant="ghost" asChild className="justify-start text-foreground hover:text-primary">
                  <Link href="/about" className="flex items-center gap-3">
                    <Info className="h-5 w-5" />
                    About
                  </Link>
                </Button>
                <Button variant="ghost" asChild className="justify-start text-foreground hover:text-primary">
                  <Link href="/whitepaper" className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5" />
                    Whitepaper
                  </Link>
                </Button>

                {isConnected ? (
                  <>
                    <Button variant="ghost" asChild className="justify-start text-foreground hover:text-primary">
                      <Link href="/dashboard" className="flex items-center gap-3">
                        <LayoutDashboard className="h-5 w-5" />
                        Dashboard
                      </Link>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start text-foreground hover:text-primary">
                      <Link href="/research" className="flex items-center gap-3">
                        <FileText className="h-5 w-5" />
                        Research
                      </Link>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start text-foreground hover:text-primary">
                      <Link href="/history" className="flex items-center gap-3">
                        <History className="h-5 w-5" />
                        History
                      </Link>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start text-foreground hover:text-primary">
                      <Link href="/dao" className="flex items-center gap-3">
                        <Users className="h-5 w-5" />
                        DAOs
                      </Link>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start text-foreground hover:text-primary">
                      <Link href="/funding" className="flex items-center gap-3">
                        <Coins className="h-5 w-5" />
                        Funding
                      </Link>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start text-foreground hover:text-primary">
                      <Link href="/researchers" className="flex items-center gap-3">
                        <UserCircle className="h-5 w-5" />
                        Researchers
                      </Link>
                    </Button>
                  </>
                ) : (
                  <div className="text-center text-muted-foreground py-4">
                    <p className="text-sm mb-2">Connect your wallet to access the platform</p>
                  </div>
                )}
                <div className="mt-4">
                  <WalletButton />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
