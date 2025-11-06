import { create } from 'zustand'
import { Address } from 'viem'

interface Web3State {
  isConnected: boolean
  address: Address | undefined
  isConnecting: boolean
  error: string | null
  setConnected: (address: Address | undefined) => void
  setConnecting: (isConnecting: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

export const useWeb3Store = create<Web3State>((set) => ({
  isConnected: false,
  address: undefined,
  isConnecting: false,
  error: null,
  setConnected: (address) => set({ isConnected: !!address, address }),
  setConnecting: (isConnecting) => set({ isConnecting }),
  setError: (error) => set({ error }),
  reset: () => set({
    isConnected: false,
    address: undefined,
    isConnecting: false,
    error: null,
  }),
}))

