import { create } from 'zustand'

interface NFT {
  tokenId: string
  name: string
  description: string
  imageUri: string
  creator: string
  timestamp: number
  transactionHash?: string
}

interface NFTState {
  nfts: NFT[]
  isLoading: boolean
  setNFTs: (nfts: NFT[]) => void
  addNFT: (nft: NFT) => void
  setLoading: (isLoading: boolean) => void
}

export const useNFTStore = create<NFTState>((set) => ({
  nfts: [],
  isLoading: false,
  setNFTs: (nfts) => set({ nfts }),
  addNFT: (nft) => set((state) => ({ nfts: [...state.nfts, nft] })),
  setLoading: (isLoading) => set({ isLoading }),
}))

