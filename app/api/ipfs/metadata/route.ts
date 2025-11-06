import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

export async function POST(request: NextRequest) {
  try {
    const { name, description, imageUri } = await request.json()

    if (!name || !description || !imageUri) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const pinataJWT = process.env.NEXT_PUBLIC_PINATA_JWT
    if (!pinataJWT) {
      return NextResponse.json(
        { error: 'Pinata JWT not configured' },
        { status: 500 }
      )
    }

    const metadata = {
      name,
      description,
      image: imageUri,
      attributes: [],
    }

    const data = JSON.stringify({
      pinataContent: metadata,
      pinataMetadata: {
        name: `${name}-metadata.json`,
      },
    })

    const res = await axios.post(
      'https://api.pinata.cloud/pinning/pinJSONToIPFS',
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${pinataJWT}`,
        },
      }
    )

    const ipfsHash = res.data.IpfsHash
    // Use custom Pinata gateway domain to avoid ORB issues
    const pinataGateway = process.env.NEXT_PUBLIC_PINATA_GATEWAY || 'gray-tropical-koi-566.mypinata.cloud'
    const metadataUri = `https://${pinataGateway}/ipfs/${ipfsHash}`

    return NextResponse.json({
      metadataUri,
      ipfsHash,
    })
  } catch (error: any) {
    console.error('Metadata upload error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to upload metadata' },
      { status: 500 }
    )
  }
}

