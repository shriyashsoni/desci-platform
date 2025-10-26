"use client"

import { useState, useEffect, useCallback } from "react"
import { connectWallet, getProvider } from "@/lib/web3"

interface WalletState {
  address: string | null
  balance: string | null
  isConnected: boolean
  isConnecting: boolean
  error: string | null
}

export function useWallet() {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    balance: null,
    isConnected: false,
    isConnecting: false,
    error: null,
  })

  const connect = useCallback(async () => {
    setWallet((prev) => ({ ...prev, isConnecting: true, error: null }))
    try {
      const result = await connectWallet()
      setWallet({
        address: result.address,
        balance: result.balance,
        isConnected: true,
        isConnecting: false,
        error: null,
      })
    } catch (error) {
      console.error("[v0] Wallet connection error:", error)
      setWallet((prev) => ({
        ...prev,
        isConnecting: false,
        error: error instanceof Error ? error.message : "Failed to connect wallet",
      }))
    }
  }, [])

  const disconnect = useCallback(() => {
    setWallet({
      address: null,
      balance: null,
      isConnected: false,
      isConnecting: false,
      error: null,
    })
  }, [])

  useEffect(() => {
    const checkConnection = async () => {
      // Only run in browser environment
      if (typeof window === "undefined") return

      try {
        const provider = getProvider()
        if (!provider) return

        const accounts = await provider.listAccounts()
        if (accounts.length > 0) {
          const result = await connectWallet()
          setWallet({
            address: result.address,
            balance: result.balance,
            isConnected: true,
            isConnecting: false,
            error: null,
          })
        }
      } catch (error) {
        // Silently fail - user can manually connect if needed
        console.error("[v0] Error checking wallet connection:", error)
      }
    }

    // Small delay to avoid hydration issues
    const timer = setTimeout(checkConnection, 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return

    const handleAccountsChanged = (accounts: string[]) => {
      try {
        if (accounts.length === 0) {
          disconnect()
        } else {
          connect()
        }
      } catch (error) {
        console.error("[v0] Error handling account change:", error)
      }
    }

    const handleChainChanged = () => {
      // Reload the page when chain changes
      window.location.reload()
    }

    window.ethereum.on("accountsChanged", handleAccountsChanged)
    window.ethereum.on("chainChanged", handleChainChanged)

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged)
        window.ethereum.removeListener("chainChanged", handleChainChanged)
      }
    }
  }, [connect, disconnect])

  return {
    ...wallet,
    connect,
    disconnect,
  }
}
