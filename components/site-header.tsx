import { Link } from "next/link"
import { Microscope } from "react-icons/md" // Added import for Microscope
import { WalletConnectButton } from "@/components/wallet-connect-button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Microscope className="h-6 w-6" />
            <span className="font-bold text-xl">DeSci Platform</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/research" className="text-sm font-medium hover:text-primary transition-colors">
              Research
            </Link>
            <Link href="/funding" className="text-sm font-medium hover:text-primary transition-colors">
              Funding
            </Link>
            <Link href="/community" className="text-sm font-medium hover:text-primary transition-colors">
              Community
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <WalletConnectButton />
        </div>
      </div>
    </header>
  )
}
