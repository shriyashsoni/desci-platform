"use client"

import { useState, useEffect } from "react"

interface RecommendationOptions {
  type: "similar" | "personalized" | "collaborators" | "daos"
  data: any
  limit?: number
}

export function useRecommendations({ type, data, limit = 5 }: RecommendationOptions) {
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!data) return

      setIsLoading(true)
      setError(null)

      try {
        let endpoint = ""
        let body = {}

        switch (type) {
          case "similar":
            endpoint = "/api/ai/recommend/research"
            body = { type: "similar", targetPaper: data.targetPaper, allPapers: data.allPapers, limit }
            break
          case "personalized":
            endpoint = "/api/ai/recommend/research"
            body = { type: "personalized", userProfile: data.userProfile, allPapers: data.allPapers, limit }
            break
          case "collaborators":
            endpoint = "/api/ai/recommend/collaborators"
            body = { userProfile: data.userProfile, allUsers: data.allUsers, limit }
            break
          case "daos":
            endpoint = "/api/ai/recommend/daos"
            body = { userProfile: data.userProfile, allDAOs: data.allDAOs, limit }
            break
        }

        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })

        if (!response.ok) {
          throw new Error("Failed to fetch recommendations")
        }

        const result = await response.json()
        setRecommendations(result.data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setIsLoading(false)
      }
    }

    fetchRecommendations()
  }, [type, data, limit])

  return { recommendations, isLoading, error }
}
