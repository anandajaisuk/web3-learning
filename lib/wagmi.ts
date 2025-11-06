import { createConfig, http } from 'wagmi'
import { sepolia } from 'wagmi/chains'
import { metaMask } from 'wagmi/connectors'

export const config = createConfig({
  chains: [sepolia],
  connectors: [
    metaMask(), // ใช้เฉพาะ MetaMask
  ],
  transports: {
    [sepolia.id]: http('https://1rpc.io/sepolia'),
  },
  ssr: false,
})

