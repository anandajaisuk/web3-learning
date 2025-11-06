'use client'

import { useState, useEffect } from 'react'
import { useAccount, useConnect, useDisconnect, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { fetchNFTsFromGraph } from '@/lib/graphql'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import { contractAddress, contractABI } from '@/lib/config'
import axios from 'axios'
import Image from 'next/image'
import { useNFTStore } from '@/store/nftStore'
import { useWeb3Store } from '@/store/web3Store'
import { ExternalLink, Copy, Check } from 'lucide-react'

export default function Home() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const { toast } = useToast()
  const { addNFT, nfts, setNFTs, setLoading } = useNFTStore()
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [memeName, setMemeName] = useState('')
  const [memeDescription, setMemeDescription] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isMinting, setIsMinting] = useState(false)
  const [currentImageUri, setCurrentImageUri] = useState<string | null>(null)
  const [copiedHash, setCopiedHash] = useState<string | null>(null)

  const { writeContract, data: hash, isPending } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash: hash || undefined,
  })

  // Fetch all NFTs from The Graph on mount
  useEffect(() => {
    const fetchNFTs = async () => {
      setLoading(true)
      try {
        // Use The Graph to fetch NFTs (fast, no RPC limits)
        const nftData = await fetchNFTsFromGraph()
        setNFTs(nftData)
      } catch (error: any) {
        console.error('Error fetching NFTs from The Graph:', error)
        
        if (error.message?.includes('has not started syncing') || error.message?.includes('not started syncing')) {
          toast({
            title: "The Graph is Syncing",
            description: "Please wait a few minutes for the subgraph to sync. Refresh the page later.",
            variant: "default",
          })
        } else if (error.message?.includes('no field')) {
          toast({
            title: "Schema Mismatch",
            description: "The Graph schema may be different. Please check the subgraph.",
            variant: "destructive",
          })
        } else {
          toast({
            title: "Error",
            description: "Failed to fetch NFTs from The Graph",
            variant: "destructive",
          })
        }
        setNFTs([])
      } finally {
        setLoading(false)
      }
    }

    // Only fetch on client side to avoid hydration issues
    if (typeof window !== 'undefined') {
      fetchNFTs()
    }
  }, [setNFTs, setLoading, toast])

  const copyToClipboard = (text: string, hash: string) => {
    navigator.clipboard.writeText(text)
    setCopiedHash(hash)
    setTimeout(() => setCopiedHash(null), 2000)
    toast({
      title: "Copied!",
      description: "Transaction hash copied to clipboard",
    })
  }

  useEffect(() => {
    if (isSuccess && currentImageUri && address && hash) {
      toast({
        title: "NFT Minted Successfully!",
        description: "Your meme NFT has been minted.",
      })
      
      // Update transaction hash in contract after minting
      // Note: This requires a separate transaction, so for now we'll rely on events
      // The transaction hash will be available from events or contract state
      
      setIsMinting(false)
      setIsUploading(false)
      setSelectedFile(null)
      setPreview(null)
      setMemeName('')
      setMemeDescription('')
      setCurrentImageUri(null)
      
      // Refetch NFTs from The Graph after minting
      setTimeout(() => {
        fetchNFTsFromGraph().then((nftData) => {
          setNFTs(nftData)
        }).catch((error) => {
          console.error('Error refetching NFTs:', error)
        })
      }, 3000) // Wait 3 seconds for The Graph to index
    }
  }, [isSuccess, hash, currentImageUri, address, toast, setNFTs])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUploadAndMint = async () => {
    if (!isConnected || !address) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet first.",
        variant: "destructive",
      })
      return
    }

    if (!selectedFile || !memeName || !memeDescription) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields and select an image.",
        variant: "destructive",
      })
      return
    }

    setIsUploading(true)
    setIsMinting(true)

    try {
      // Step 1: Upload image to IPFS
      const formData = new FormData()
      formData.append('file', selectedFile)

      const uploadRes = await axios.post('/api/ipfs/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      const imageUri = uploadRes.data.ipfsUrl
      setCurrentImageUri(imageUri)

      // Step 2: Upload metadata to IPFS
      const metadataRes = await axios.post('/api/ipfs/metadata', {
        name: memeName,
        description: memeDescription,
        imageUri,
      })

      const metadataUri = metadataRes.data.metadataUri
      setIsUploading(false)

      // Step 3: Mint NFT
      // Note: We can't get transaction hash before sending, so we'll use a placeholder
      // The actual transaction hash will be available after the transaction is confirmed
      // For now, we'll use a zero hash and update it later via events
      const zeroHash = '0x0000000000000000000000000000000000000000000000000000000000000000' as `0x${string}`
      
      writeContract({
        address: contractAddress,
        abi: contractABI,
        functionName: 'safeMint',
        args: [address, memeName, memeDescription, metadataUri, zeroHash],
      })

      toast({
        title: "Transaction Sent",
        description: "Please confirm the transaction in your wallet.",
      })
    } catch (error: any) {
      console.error('Mint error:', error)
      toast({
        title: "Error",
        description: error.message || "Failed to mint NFT",
        variant: "destructive",
      })
      setIsUploading(false)
      setIsMinting(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Meme NFT Platform
          </h1>
          <p className="text-gray-600">Create and mint your meme as NFT on Web3</p>
        </header>

        {/* Wallet Connection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Wallet Connection</CardTitle>
            <CardDescription>Connect your wallet to start minting NFTs</CardDescription>
          </CardHeader>
          <CardContent>
            {isConnected ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Connected</p>
                  <p className="font-mono text-sm">{address}</p>
                </div>
                <Button onClick={() => disconnect()} variant="outline">
                  Disconnect
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {connectors.map((connector) => (
                  <Button
                    key={connector.id}
                    onClick={() => connect({ connector })}
                    className="w-full"
                  >
                    Connect {connector.name}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Mint Form */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Create Meme NFT</CardTitle>
              <CardDescription>Upload your meme and mint it as NFT</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Meme Name</label>
                <Input
                  placeholder="Enter meme name"
                  value={memeName}
                  onChange={(e) => setMemeName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <Input
                  placeholder="Enter description"
                  value={memeDescription}
                  onChange={(e) => setMemeDescription(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Image</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                />
              </div>
              {preview && (
                <div className="mt-4">
                  <Image
                    src={preview}
                    alt="Preview"
                    width={300}
                    height={300}
                    className="rounded-lg object-cover"
                  />
                </div>
              )}
              <Button
                onClick={handleUploadAndMint}
                disabled={!isConnected || isUploading || isMinting || isPending || isConfirming}
                className="w-full"
              >
                {isUploading || isMinting || isPending || isConfirming
                  ? 'Processing...'
                  : 'Mint NFT'}
              </Button>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
              <CardDescription>How it works</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Step 1: Connect Wallet</h3>
                <p className="text-sm text-gray-600">
                  Connect your MetaMask wallet to Sepolia testnet
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Step 2: Upload Image</h3>
                <p className="text-sm text-gray-600">
                  Upload your meme image (it will be stored on IPFS)
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Step 3: Mint NFT</h3>
                <p className="text-sm text-gray-600">
                  Create metadata and mint your meme as NFT on blockchain
                </p>
              </div>
              <div className="pt-4 border-t">
                <p className="text-xs text-gray-500">
                  Network: Sepolia Testnet
                </p>
                <p className="text-xs text-gray-500">
                  Contract: {contractAddress}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* NFT Gallery */}
        {nfts.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Your NFT Collection</CardTitle>
              <CardDescription>Minted NFTs will appear here</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {nfts.map((nft) => (
                  <div key={nft.tokenId} className="border rounded-lg p-4 hover:shadow-lg transition-shadow bg-white">
                    <div className="relative mb-4 overflow-hidden rounded-lg bg-gray-100" style={{ aspectRatio: '1 / 1' }}>
                      {/* Use custom Pinata gateway domain directly - no ORB issues */}
                      <img
                        src={nft.imageUri}
                        alt={nft.name}
                        className="w-full h-full object-cover"
                        style={{ aspectRatio: '1 / 1' }}
                        onError={(e) => {
                          // Show placeholder if image fails to load
                          const target = e.target as HTMLImageElement
                          target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23ddd" width="400" height="400"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="18" dy="10.5" font-weight="bold" x="50%25" y="50%25" text-anchor="middle"%3EImage not available%3C/text%3E%3C/svg%3E'
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">{nft.name}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{nft.description}</p>
                      {nft.transactionHash && (
                        <div className="pt-2 border-t">
                          <p className="text-xs text-gray-500 mb-2">Transaction:</p>
                          <div className="flex items-center gap-2">
                            <a
                              href={`https://sepolia.etherscan.io/tx/${nft.transactionHash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-600 hover:text-blue-800 break-all font-mono flex-1"
                            >
                              {nft.transactionHash.slice(0, 10)}...{nft.transactionHash.slice(-8)}
                            </a>
                            <button
                              onClick={() => copyToClipboard(nft.transactionHash!, nft.transactionHash!)}
                              className="p-1 hover:bg-gray-100 rounded"
                              title="Copy transaction hash"
                            >
                              {copiedHash === nft.transactionHash ? (
                                <Check className="h-3 w-3 text-green-600" />
                              ) : (
                                <Copy className="h-3 w-3 text-gray-500" />
                              )}
                            </button>
                            <a
                              href={`https://sepolia.etherscan.io/tx/${nft.transactionHash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 hover:bg-gray-100 rounded"
                              title="View on Etherscan"
                            >
                              <ExternalLink className="h-3 w-3 text-gray-500" />
                            </a>
                          </div>
                        </div>
                      )}
                      <div className="pt-2 border-t">
                        <p className="text-xs text-gray-500">
                          Creator: {nft.creator.slice(0, 6)}...{nft.creator.slice(-4)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(nft.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}

