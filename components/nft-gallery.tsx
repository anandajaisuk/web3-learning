'use client'

import { useEffect } from 'react'
import { useReadContract, useAccount } from 'wagmi'
import { contractAddress, contractABI } from '@/lib/config'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import { useNFTStore } from '@/store/nftStore'

export function NFTGallery() {
  const { address } = useAccount()
  const { nfts, setNFTs, setLoading } = useNFTStore()

  const { data: totalSupply } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: 'totalSupply',
  })

  useEffect(() => {
    // This is a simplified version - in production, you'd query all tokens
    // For now, we'll just show what's in the store
  }, [totalSupply])

  if (nfts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your NFT Collection</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-gray-500">No NFTs minted yet. Start minting!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your NFT Collection</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {nfts.map((nft) => (
            <div key={nft.tokenId} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
              <div className="relative aspect-square mb-2">
                <Image
                  src={nft.imageUri}
                  alt={nft.name}
                  fill
                  className="rounded-lg object-cover"
                />
              </div>
              <h3 className="font-semibold text-lg">{nft.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{nft.description}</p>
              <p className="text-xs text-gray-400">
                Token ID: {nft.tokenId}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

