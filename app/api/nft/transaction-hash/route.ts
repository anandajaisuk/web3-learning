import { NextRequest, NextResponse } from 'next/server'
import { createPublicClient, http, parseAbiItem } from 'viem'
import { sepolia } from 'viem/chains'

const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`

const contractABI = [
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }],
    name: 'getMemeInfo',
    outputs: [
      {
        components: [
          { internalType: 'string', name: 'name', type: 'string' },
          { internalType: 'string', name: 'description', type: 'string' },
          { internalType: 'string', name: 'imageUri', type: 'string' },
          { internalType: 'uint256', name: 'timestamp', type: 'uint256' },
          { internalType: 'address', name: 'creator', type: 'address' },
        ],
        internalType: 'struct MemeNFT.MemeInfo',
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
] as const

// In-memory cache (in production, use Redis or database)
const transactionHashCache = new Map<string, string>()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tokenId = searchParams.get('tokenId')

    if (!tokenId) {
      return NextResponse.json({ error: 'Token ID required' }, { status: 400 })
    }

    // Check cache first
    if (transactionHashCache.has(tokenId)) {
      return NextResponse.json({
        transactionHash: transactionHashCache.get(tokenId),
      })
    }

    const publicClient = createPublicClient({
      chain: sepolia,
      transport: http('https://1rpc.io/sepolia'),
    })

    // Query events in batches to find transaction hash
    const currentBlock = await publicClient.getBlockNumber()
    const batchSize = BigInt(10000)
    let fromBlock = BigInt(0)
    let transactionHash: string | undefined

    // Query from contract deployment block (you can get this from deployment)
    // For now, query from block 0 but in batches
    while (fromBlock < currentBlock && !transactionHash) {
      const toBlock = fromBlock + batchSize > currentBlock ? currentBlock : fromBlock + batchSize

      try {
        const events = await publicClient.getLogs({
          address: contractAddress,
          event: parseAbiItem(
            'event MemeMinted(uint256 indexed tokenId, address indexed creator, string name, string imageUri)'
          ),
          fromBlock,
          toBlock,
          args: {
            tokenId: BigInt(tokenId),
          },
        })

        if (events.length > 0) {
          transactionHash = events[0].transactionHash
          // Cache it
          transactionHashCache.set(tokenId, transactionHash)
          break
        }
      } catch (error) {
        console.warn(`Error querying blocks ${fromBlock}-${toBlock}:`, error)
      }

      fromBlock = toBlock + BigInt(1)

      // Limit to last 100000 blocks to avoid too many requests
      if (currentBlock - fromBlock > BigInt(100000)) {
        fromBlock = currentBlock - BigInt(100000)
      }
    }

    if (!transactionHash) {
      return NextResponse.json(
        { error: 'Transaction hash not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ transactionHash })
  } catch (error: any) {
    console.error('Error fetching transaction hash:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch transaction hash' },
      { status: 500 }
    )
  }
}

// Background job to fetch and cache all transaction hashes
export async function POST(request: NextRequest) {
  try {
    const { totalSupply } = await request.json()

    if (!totalSupply) {
      return NextResponse.json({ error: 'Total supply required' }, { status: 400 })
    }

    const publicClient = createPublicClient({
      chain: sepolia,
      transport: http('https://1rpc.io/sepolia'),
    })

    const currentBlock = await publicClient.getBlockNumber()
    const batchSize = BigInt(10000)
    let fromBlock = BigInt(0)
    const allEvents: any[] = []

    // Query all events in batches
    while (fromBlock < currentBlock) {
      const toBlock = fromBlock + batchSize > currentBlock ? currentBlock : fromBlock + batchSize

      try {
        const events = await publicClient.getLogs({
          address: contractAddress,
          event: parseAbiItem(
            'event MemeMinted(uint256 indexed tokenId, address indexed creator, string name, string imageUri)'
          ),
          fromBlock,
          toBlock,
        })

        allEvents.push(...events)
      } catch (error) {
        console.warn(`Error querying blocks ${fromBlock}-${toBlock}:`, error)
      }

      fromBlock = toBlock + BigInt(1)

      // Limit to last 200000 blocks
      if (currentBlock - fromBlock > BigInt(200000)) {
        fromBlock = currentBlock - BigInt(200000)
      }
    }

    // Cache all transaction hashes
    allEvents.forEach((event) => {
      const tokenId = event.args.tokenId?.toString()
      if (tokenId && event.transactionHash) {
        transactionHashCache.set(tokenId, event.transactionHash)
      }
    })

    return NextResponse.json({
      success: true,
      cached: transactionHashCache.size,
      events: allEvents.length,
    })
  } catch (error: any) {
    console.error('Error caching transaction hashes:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to cache transaction hashes' },
      { status: 500 }
    )
  }
}

