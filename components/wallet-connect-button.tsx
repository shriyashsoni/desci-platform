"use client"

import { Button } from "@/components/ui/button"
import { useWallet } from "@/hooks/use-wallet"
import { Wallet } from "lucide-react"

export function WalletConnectButton() {
  const { address, isConnected, isConnecting, connect, disconnect } = useWallet()

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  if (isConnected && address) {
    return (
      <Button variant="outline" onClick={disconnect}>
        <Wallet className="mr-2 h-4 w-4" />
        {formatAddress(address)}
      </Button>
    )
  }

  return (
    <Button onClick={connect} disabled={isConnecting}>
      <Wallet className="mr-2 h-4 w-4" />
      {isConnecting ? "Connecting..." : "Connect Wallet"}
    </Button>
  )
}
