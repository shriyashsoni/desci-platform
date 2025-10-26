// AI-powered recommendation system for research papers and collaborators

interface ResearchPaper {
  id: string
  title: string
  abstract: string
  keywords: string[]
  category: string
  authors: string[]
}

interface UserProfile {
  address: string
  interests: string[]
  researchAreas: string[]
  collaborations: string[]
}

// Calculate similarity score between two text strings using simple word overlap
function calculateTextSimilarity(text1: string, text2: string): number {
  const words1 = text1.toLowerCase().split(/\s+/)
  const words2 = text2.toLowerCase().split(/\s+/)

  const set1 = new Set(words1)
  const set2 = new Set(words2)

  const intersection = new Set([...set1].filter((x) => set2.has(x)))
  const union = new Set([...set1, ...set2])

  return intersection.size / union.size
}

// Calculate keyword overlap score
function calculateKeywordSimilarity(keywords1: string[], keywords2: string[]): number {
  if (keywords1.length === 0 || keywords2.length === 0) return 0

  const set1 = new Set(keywords1.map((k) => k.toLowerCase()))
  const set2 = new Set(keywords2.map((k) => k.toLowerCase()))

  const intersection = new Set([...set1].filter((x) => set2.has(x)))
  return intersection.size / Math.max(set1.size, set2.size)
}

// Generate embeddings-like vector from text (simplified version)
function generateTextVector(text: string, keywords: string[]): number[] {
  const allText = `${text} ${keywords.join(" ")}`.toLowerCase()
  const words = allText.split(/\s+/)

  // Create a simple frequency-based vector
  const wordFreq = new Map<string, number>()
  words.forEach((word) => {
    wordFreq.set(word, (wordFreq.get(word) || 0) + 1)
  })

  // Convert to normalized vector (simplified)
  const vector = Array.from(wordFreq.values())
  const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0))

  return vector.map((val) => val / magnitude)
}

// Calculate cosine similarity between two vectors
function cosineSimilarity(vec1: number[], vec2: number[]): number {
  const minLength = Math.min(vec1.length, vec2.length)
  let dotProduct = 0
  let mag1 = 0
  let mag2 = 0

  for (let i = 0; i < minLength; i++) {
    dotProduct += vec1[i] * vec2[i]
    mag1 += vec1[i] * vec1[i]
    mag2 += vec2[i] * vec2[i]
  }

  mag1 = Math.sqrt(mag1)
  mag2 = Math.sqrt(mag2)

  if (mag1 === 0 || mag2 === 0) return 0
  return dotProduct / (mag1 * mag2)
}

export function recommendSimilarResearch(
  targetPaper: ResearchPaper,
  allPapers: ResearchPaper[],
  limit = 5,
): Array<ResearchPaper & { score: number }> {
  const recommendations = allPapers
    .filter((paper) => paper.id !== targetPaper.id)
    .map((paper) => {
      // Calculate multiple similarity metrics
      const titleSimilarity = calculateTextSimilarity(targetPaper.title, paper.title)
      const abstractSimilarity = calculateTextSimilarity(targetPaper.abstract, paper.abstract)
      const keywordSimilarity = calculateKeywordSimilarity(targetPaper.keywords, paper.keywords)
      const categorySimilarity = targetPaper.category === paper.category ? 1 : 0

      // Generate vectors for semantic similarity
      const targetVector = generateTextVector(`${targetPaper.title} ${targetPaper.abstract}`, targetPaper.keywords)
      const paperVector = generateTextVector(`${paper.title} ${paper.abstract}`, paper.keywords)
      const semanticSimilarity = cosineSimilarity(targetVector, paperVector)

      // Weighted combination of all metrics
      const score =
        titleSimilarity * 0.2 +
        abstractSimilarity * 0.3 +
        keywordSimilarity * 0.25 +
        categorySimilarity * 0.1 +
        semanticSimilarity * 0.15

      return {
        ...paper,
        score,
      }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  return recommendations
}

export function recommendResearchForUser(
  userProfile: UserProfile,
  allPapers: ResearchPaper[],
  limit = 10,
): Array<ResearchPaper & { score: number; reason: string }> {
  const userInterests = userProfile.interests.join(" ").toLowerCase()
  const userAreas = userProfile.researchAreas.join(" ").toLowerCase()

  const recommendations = allPapers
    .map((paper) => {
      const paperText = `${paper.title} ${paper.abstract} ${paper.keywords.join(" ")}`.toLowerCase()

      // Calculate relevance to user interests
      const interestScore = calculateTextSimilarity(userInterests, paperText)
      const areaScore = calculateTextSimilarity(userAreas, paperText)

      // Check if paper is in user's research areas
      const categoryMatch = userProfile.researchAreas.some(
        (area) => area.toLowerCase() === paper.category.toLowerCase(),
      )

      // Calculate keyword overlap with user interests
      const keywordScore = calculateKeywordSimilarity(userProfile.interests, paper.keywords)

      // Weighted score
      const score = interestScore * 0.3 + areaScore * 0.3 + keywordScore * 0.25 + (categoryMatch ? 0.15 : 0)

      // Determine recommendation reason
      let reason = "Matches your interests"
      if (categoryMatch) reason = `Relevant to ${paper.category}`
      if (keywordScore > 0.5) reason = "Strong keyword match"
      if (areaScore > 0.6) reason = "Highly relevant to your research area"

      return {
        ...paper,
        score,
        reason,
      }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  return recommendations
}

export function recommendCollaborators(
  userProfile: UserProfile,
  allUsers: UserProfile[],
  limit = 5,
): Array<UserProfile & { score: number; reason: string }> {
  const recommendations = allUsers
    .filter((user) => user.address !== userProfile.address)
    .map((user) => {
      // Calculate overlap in research areas
      const areaOverlap = calculateKeywordSimilarity(userProfile.researchAreas, user.researchAreas)

      // Calculate overlap in interests
      const interestOverlap = calculateKeywordSimilarity(userProfile.interests, user.interests)

      // Check for complementary skills (different but related areas)
      const complementaryScore = areaOverlap > 0.3 && areaOverlap < 0.7 ? 0.2 : 0 // Sweet spot for collaboration

      // Weighted score
      const score = areaOverlap * 0.4 + interestOverlap * 0.4 + complementaryScore

      // Determine reason
      let reason = "Similar research interests"
      if (areaOverlap > 0.7) reason = "Works in the same research area"
      if (complementaryScore > 0) reason = "Complementary research expertise"

      return {
        ...user,
        score,
        reason,
      }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  return recommendations
}

export function recommendDAOs(
  userProfile: UserProfile,
  allDAOs: Array<{ id: string; name: string; description: string; category: string; focus: string[] }>,
  limit = 5,
): Array<{ id: string; name: string; description: string; category: string; focus: string[]; score: number }> {
  const recommendations = allDAOs
    .map((dao) => {
      const daoText = `${dao.name} ${dao.description} ${dao.focus.join(" ")}`.toLowerCase()
      const userText = `${userProfile.interests.join(" ")} ${userProfile.researchAreas.join(" ")}`.toLowerCase()

      // Calculate relevance
      const textSimilarity = calculateTextSimilarity(userText, daoText)
      const focusOverlap = calculateKeywordSimilarity(userProfile.researchAreas, dao.focus)
      const categoryMatch = userProfile.researchAreas.some((area) => area.toLowerCase() === dao.category.toLowerCase())

      const score = textSimilarity * 0.3 + focusOverlap * 0.5 + (categoryMatch ? 0.2 : 0)

      return {
        ...dao,
        score,
      }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  return recommendations
}
