import { BigInt } from "@graphprotocol/graph-ts"
import { MemeMinted, NFT } from "../generated/schema"
import { MemeMinted as MemeMintedEvent } from "../generated/MemeNFT/MemeNFT"

export function handleMemeMinted(event: MemeMintedEvent): void {
  // Create MemeMinted entity
  let memeMinted = new MemeMinted(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  memeMinted.tokenId = event.params.tokenId
  memeMinted.creator = event.params.creator
  memeMinted.name = event.params.name
  memeMinted.imageUri = event.params.imageUri
  memeMinted.transactionHash = event.transaction.hash
  memeMinted.blockNumber = event.block.number
  memeMinted.blockTimestamp = event.block.timestamp
  memeMinted.save()

  // Create or update NFT entity
  let nftId = event.params.tokenId.toString()
  let nft = NFT.load(nftId)
  
  if (nft == null) {
    nft = new NFT(nftId)
  }
  
  nft.tokenId = event.params.tokenId
  nft.name = event.params.name
  nft.description = "" // Description is not in event, fetch from contract if needed
  nft.imageUri = event.params.imageUri
  nft.creator = event.params.creator
  nft.timestamp = event.block.timestamp
  nft.transactionHash = event.transaction.hash
  nft.mintedAt = event.block.timestamp
  nft.save()
}

