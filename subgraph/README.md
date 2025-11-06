# The Graph Setup Instructions

## 1. Install Dependencies

```bash
cd subgraph
npm install
```

## 2. Get Contract ABI

Copy the ABI from your compiled contract:
```bash
cp ../contracts/artifacts/contracts/MemeNFT.sol/MemeNFT.json ./abis/MemeNFT.json
```

## 3. Update Contract Address

Edit `subgraph.yaml` and update the contract address:
```yaml
source:
  address: "YOUR_CONTRACT_ADDRESS"
  startBlock: BLOCK_NUMBER_WHEN_DEPLOYED
```

## 4. Generate Code

```bash
npm run codegen
```

## 5. Build Subgraph

```bash
npm run build
```

## 6. Deploy to The Graph Studio

1. Go to https://thegraph.com/studio/
2. Create a new subgraph
3. Get your deploy key
4. Deploy:

```bash
graph auth --studio YOUR_DEPLOY_KEY
npm run deploy
```

## 7. Query from Frontend

Install GraphQL client:
```bash
npm install @apollo/client graphql
```

Create client:
```typescript
import { ApolloClient, InMemoryCache, gql } from '@apollo/client'

const client = new ApolloClient({
  uri: 'YOUR_SUBGRAPH_URL',
  cache: new InMemoryCache()
})
```

Query NFTs:
```typescript
const GET_NFTS = gql`
  query GetNFTs {
    nFTs(first: 1000, orderBy: mintedAt, orderDirection: desc) {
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

const { data } = await client.query({ query: GET_NFTS })
```

## Benefits

✅ **No Contract Changes** - Use existing contract
✅ **Fast Queries** - Indexed data
✅ **No RPC Limits** - Unlimited queries
✅ **Scalable** - Handles 100k+ users
✅ **GraphQL API** - Easy to query

