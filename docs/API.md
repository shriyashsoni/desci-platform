# API Documentation

## Overview

The DeSci Platform provides RESTful API endpoints for interacting with research papers, DAOs, funding, and AI recommendations.

## Base URL

- Development: `http://localhost:3000/api`
- Production: `https://your-domain.com/api`

## Authentication

Most endpoints require a connected Web3 wallet. The wallet address is used for authentication and authorization.

---

## IPFS Endpoints

### Upload File to IPFS

Upload a file to IPFS via Pinata.

**Endpoint:** `POST /api/ipfs/upload`

**Request:**
\`\`\`json
{
  "file": "base64_encoded_file_data",
  "filename": "research-paper.pdf"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "ipfsHash": "QmXxxx...",
  "pinataUrl": "https://gateway.pinata.cloud/ipfs/QmXxxx..."
}
\`\`\`

### Upload Metadata to IPFS

Upload JSON metadata to IPFS.

**Endpoint:** `POST /api/ipfs/metadata`

**Request:**
\`\`\`json
{
  "title": "Research Paper Title",
  "authors": ["0x123...", "0x456..."],
  "abstract": "Paper abstract...",
  "keywords": ["AI", "Blockchain"],
  "category": "Computer Science"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "ipfsHash": "QmYyyy...",
  "metadataUrl": "https://gateway.pinata.cloud/ipfs/QmYyyy..."
}
\`\`\`

---

## Research Endpoints

### Get All Research Papers

Retrieve all published research papers.

**Endpoint:** `GET /api/research`

**Query Parameters:**
- `category` (optional): Filter by category
- `author` (optional): Filter by author address
- `limit` (optional): Number of results (default: 50)

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Research Paper Title",
      "authors": ["0x123..."],
      "category": "Computer Science",
      "ipfsHash": "QmXxxx...",
      "nftTokenId": "1",
      "timestamp": "2024-01-01T00:00:00Z",
      "citations": 5,
      "status": "published"
    }
  ]
}
\`\`\`

### Submit Research Paper

Submit a new research paper.

**Endpoint:** `POST /api/research`

**Request:**
\`\`\`json
{
  "title": "Research Paper Title",
  "authors": ["0x123...", "0x456..."],
  "abstract": "Paper abstract...",
  "ipfsHash": "QmXxxx...",
  "category": "Computer Science",
  "keywords": ["AI", "Blockchain"]
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": "1",
    "transactionHash": "0xabc...",
    "nftTokenId": "1"
  }
}
\`\`\`

### Get Research Paper Details

Get detailed information about a specific paper.

**Endpoint:** `GET /api/research/[id]`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Research Paper Title",
    "authors": ["0x123..."],
    "abstract": "Full abstract...",
    "ipfsHash": "QmXxxx...",
    "category": "Computer Science",
    "keywords": ["AI", "Blockchain"],
    "nftTokenId": "1",
    "citations": 5,
    "reviews": [],
    "funding": "1000000000000000000"
  }
}
\`\`\`

---

## DAO Endpoints

### Get All DAOs

Retrieve all registered DAOs.

**Endpoint:** `GET /api/dao`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "AI Research DAO",
      "description": "DAO for AI research",
      "members": 150,
      "treasury": "10000000000000000000",
      "proposals": 5,
      "category": "Artificial Intelligence"
    }
  ]
}
\`\`\`

### Get DAO Proposals

Get all proposals for a specific DAO.

**Endpoint:** `GET /api/dao/proposals?daoId=[id]`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Fund Research Project X",
      "description": "Proposal to fund...",
      "proposer": "0x123...",
      "votesFor": "5000000000000000000",
      "votesAgainst": "1000000000000000000",
      "status": "active",
      "deadline": "2024-12-31T23:59:59Z"
    }
  ]
}
\`\`\`

### Create Proposal

Create a new DAO proposal.

**Endpoint:** `POST /api/dao/proposals`

**Request:**
\`\`\`json
{
  "daoId": "1",
  "title": "Proposal Title",
  "description": "Detailed description...",
  "targets": ["0xContractAddress"],
  "values": ["0"],
  "calldatas": ["0x..."],
  "proposer": "0x123..."
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "proposalId": "1",
    "transactionHash": "0xabc..."
  }
}
\`\`\`

### Vote on Proposal

Cast a vote on a proposal.

**Endpoint:** `POST /api/dao/proposals/[id]/vote`

**Request:**
\`\`\`json
{
  "voter": "0x123...",
  "support": true,
  "weight": "1000000000000000000"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "transactionHash": "0xabc...",
    "votesFor": "6000000000000000000",
    "votesAgainst": "1000000000000000000"
  }
}
\`\`\`

---

## Funding Endpoints

### Get Funding Projects

Retrieve all funding projects.

**Endpoint:** `GET /api/funding`

**Query Parameters:**
- `status` (optional): Filter by status (active, funded, failed)
- `category` (optional): Filter by category

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Research Project Title",
      "description": "Project description...",
      "creator": "0x123...",
      "fundingGoal": "10000000000000000000",
      "currentFunding": "5000000000000000000",
      "deadline": "2024-12-31T23:59:59Z",
      "status": "active",
      "backers": 25
    }
  ]
}
\`\`\`

### Create Funding Project

Create a new funding project.

**Endpoint:** `POST /api/funding`

**Request:**
\`\`\`json
{
  "title": "Project Title",
  "description": "Detailed description...",
  "fundingGoal": "10000000000000000000",
  "deadline": "2024-12-31T23:59:59Z",
  "milestones": [
    {
      "description": "Milestone 1",
      "amount": "3000000000000000000"
    }
  ],
  "creator": "0x123..."
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "projectId": "1",
    "transactionHash": "0xabc..."
  }
}
\`\`\`

---

## AI Recommendation Endpoints

### Get Research Recommendations

Get AI-powered research paper recommendations.

**Endpoint:** `POST /api/ai/recommend/research`

**Request:**
\`\`\`json
{
  "userAddress": "0x123...",
  "interests": ["AI", "Blockchain"],
  "limit": 10
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Recommended Paper",
      "score": 0.95,
      "reason": "Matches your interests in AI and Blockchain"
    }
  ]
}
\`\`\`

### Find Collaborators

Find potential research collaborators.

**Endpoint:** `POST /api/ai/recommend/collaborators`

**Request:**
\`\`\`json
{
  "userAddress": "0x123...",
  "researchArea": "Artificial Intelligence",
  "limit": 5
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "address": "0x456...",
      "name": "Dr. Jane Smith",
      "expertise": ["AI", "Machine Learning"],
      "reputation": 850,
      "matchScore": 0.88
    }
  ]
}
\`\`\`

### Semantic Search

Perform semantic search across research papers.

**Endpoint:** `POST /api/ai/search`

**Request:**
\`\`\`json
{
  "query": "machine learning applications in healthcare",
  "limit": 20
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "ML in Healthcare",
      "relevanceScore": 0.92,
      "snippet": "This paper explores..."
    }
  ]
}
\`\`\`

---

## Error Responses

All endpoints return errors in the following format:

\`\`\`json
{
  "success": false,
  "error": "Error message description"
}
\`\`\`

**Common HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

- **Anonymous**: 100 requests per hour
- **Authenticated**: 1000 requests per hour

---

## Webhooks (Coming Soon)

Subscribe to events:
- New research published
- Proposal created
- Funding milestone reached
- DAO vote completed
