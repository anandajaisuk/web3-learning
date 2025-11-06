import { NextRequest, NextResponse } from 'next/server'
import FormData from 'form-data'
import axios from 'axios'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const pinataJWT = process.env.NEXT_PUBLIC_PINATA_JWT
    if (!pinataJWT) {
      return NextResponse.json({ error: 'Pinata JWT not configured' }, { status: 500 })
    }

    // Convert File to Buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const data = new FormData()
    data.append('file', buffer, {
      filename: file.name,
      contentType: file.type,
    })

    const pinataMetadata = JSON.stringify({
      name: file.name,
    })
    data.append('pinataMetadata', pinataMetadata)

    const pinataOptions = JSON.stringify({
      cidVersion: 1,
    })
    data.append('pinataOptions', pinataOptions)

    const res = await axios.post(
      'https://api.pinata.cloud/pinning/pinFileToIPFS',
      data,
      {
        headers: {
          Authorization: `Bearer ${pinataJWT}`,
          ...data.getHeaders(),
        },
      }
    )

    const ipfsHash = res.data.IpfsHash
    // Use custom Pinata gateway domain to avoid ORB issues
    // Format: https://{subdomain}.mypinata.cloud/ipfs/{hash}
    const pinataGateway = process.env.NEXT_PUBLIC_PINATA_GATEWAY || 'gray-tropical-koi-566.mypinata.cloud'
    const ipfsUrl = `https://${pinataGateway}/ipfs/${ipfsHash}`

    return NextResponse.json({
      ipfsHash,
      ipfsUrl,
    })
  } catch (error: any) {
    console.error('IPFS upload error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to upload to IPFS' },
      { status: 500 }
    )
  }
}

