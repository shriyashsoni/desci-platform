// IPFS integration using Pinata or IPFS HTTP client

export interface IPFSUploadResult {
  ipfsHash: string
  pinataUrl: string
  size: number
}

function getPinataCredentials() {
  return {
    apiKey: process.env.PINATA_API_KEY || "",
    secretKey: process.env.PINATA_SECRET_KEY || "",
    jwt: process.env.PINATA_JWT || "",
  }
}

export async function uploadToIPFS(file: File): Promise<IPFSUploadResult> {
  const { jwt } = getPinataCredentials()

  const formData = new FormData()
  formData.append("file", file)

  const metadata = JSON.stringify({
    name: file.name,
    keyvalues: {
      uploadedAt: new Date().toISOString(),
    },
  })
  formData.append("pinataMetadata", metadata)

  const options = JSON.stringify({
    cidVersion: 1,
  })
  formData.append("pinataOptions", options)

  try {
    const response = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`IPFS upload failed: ${response.statusText}`)
    }

    const data = await response.json()
    return {
      ipfsHash: data.IpfsHash,
      pinataUrl: `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`,
      size: data.PinSize,
    }
  } catch (error) {
    console.error("Error uploading to IPFS:", error)
    throw error
  }
}

export async function uploadJSONToIPFS(jsonData: any): Promise<IPFSUploadResult> {
  const { jwt } = getPinataCredentials()

  const data = JSON.stringify({
    pinataContent: jsonData,
    pinataMetadata: {
      name: "research-metadata.json",
      keyvalues: {
        uploadedAt: new Date().toISOString(),
      },
    },
    pinataOptions: {
      cidVersion: 1,
    },
  })

  try {
    const response = await fetch("https://api.pinata.cloud/pinning/pinJSONToIPFS", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: data,
    })

    if (!response.ok) {
      throw new Error(`IPFS JSON upload failed: ${response.statusText}`)
    }

    const result = await response.json()
    return {
      ipfsHash: result.IpfsHash,
      pinataUrl: `https://gateway.pinata.cloud/ipfs/${result.IpfsHash}`,
      size: result.PinSize,
    }
  } catch (error) {
    console.error("Error uploading JSON to IPFS:", error)
    throw error
  }
}

export async function getFromIPFS(ipfsHash: string): Promise<any> {
  try {
    const response = await fetch(`https://gateway.pinata.cloud/ipfs/${ipfsHash}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch from IPFS: ${response.statusText}`)
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching from IPFS:", error)
    throw error
  }
}
