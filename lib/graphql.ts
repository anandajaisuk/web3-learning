import { ApolloClient, InMemoryCache, gql, HttpLink } from '@apollo/client'

// Initialize Apollo Client with your subgraph URL
const httpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_SUBGRAPH_URL || 'https://api.studio.thegraph.com/query/1714631/meme-nft/v0.0.1',
})

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
  ssrMode: typeof window === 'undefined', // Disable SSR mode for Next.js
})

// GraphQL Query to get all NFTs
const GET_NFTS = gql`
  query GetNFTs($first: Int, $skip: Int) {
    nfts(
      first: $first
      skip: $skip
      orderBy: mintedAt
      orderDirection: desc
    ) {
      id
      tokenId
      name
      description
      imageUri
      creator
      transactionHash
      mintedAt
    }
  }
`

// Query to get MemeMinted events
const GET_MEME_MINTED_EVENTS = gql`
  query GetMemeMintedEvents($first: Int, $skip: Int) {
    memeMinteds(
      first: $first
      skip: $skip
      orderBy: blockTimestamp
      orderDirection: desc
    ) {
      id
      tokenId
      creator
      name
      imageUri
      transactionHash
      blockTimestamp
    }
  }
`

// Fetch NFTs from The Graph
export async function fetchNFTsFromGraph() {
  try {
    const { data } = await client.query({
      query: GET_NFTS,
      variables: {
        first: 1000,
        skip: 0
      },
      fetchPolicy: 'network-only' // Always fetch fresh data
    })
    
    if (!data || !(data as any).nfts) {
      return []
    }
    
    return (data as any).nfts.map((nft: any) => ({
      tokenId: nft.tokenId.toString(),
      name: nft.name,
      description: nft.description || '',
      imageUri: nft.imageUri,
      creator: nft.creator.toLowerCase(),
      timestamp: Number(nft.mintedAt) * 1000,
      transactionHash: nft.transactionHash,
    }))
  } catch (error) {
    console.error('Error fetching NFTs from The Graph:', error)
    return []
  }
}

// Fetch MemeMinted events
export async function fetchMemeMintedEvents() {
  try {
    const { data } = await client.query({
      query: GET_MEME_MINTED_EVENTS,
      variables: {
        first: 1000,
        skip: 0
      },
      fetchPolicy: 'network-only'
    })
    
    if (!data || !(data as any).memeMinteds) {
      return []
    }
    
    return (data as any).memeMinteds
  } catch (error) {
    console.error('Error fetching MemeMinted events:', error)
    return []
  }
}

export { client, GET_NFTS, GET_MEME_MINTED_EVENTS }

