const { ethers } = require("hardhat");

async function main() {
  // Check if accounts are configured
  const signers = await ethers.getSigners();
  
  if (!signers || signers.length === 0) {
    throw new Error(
      "No accounts found. Please set PRIVATE_KEY in .env file in the contracts folder.\n" +
      "Create a .env file with:\n" +
      "PRIVATE_KEY=your_private_key_without_0x_prefix\n" +
      "SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161 (optional)"
    );
  }

  const [deployer] = signers;
  
  console.log("Deploying contracts with account:", deployer.address);
  
  // Try to get balance with retry
  let balance;
  try {
    balance = await ethers.provider.getBalance(deployer.address);
    console.log("Account balance:", ethers.formatEther(balance), "ETH");
  } catch (error) {
    console.warn("Warning: Could not fetch balance. Continuing deployment...");
    console.warn("Error:", error.message);
  }
  
  if (balance && balance === 0n) {
    console.warn("\n⚠️  WARNING: Account balance is 0 ETH!");
    console.warn("Please get Sepolia ETH from: https://sepoliafaucet.com/");
    console.warn("Address:", deployer.address);
  }
  
  console.log("\nDeploying MemeNFT contract...");
  const MemeNFT = await ethers.getContractFactory("MemeNFT");
  const memeNFT = await MemeNFT.deploy(deployer.address);
  
  console.log("Waiting for deployment confirmation...");
  await memeNFT.waitForDeployment();
  
  const address = await memeNFT.getAddress();
  console.log("\n✅ MemeNFT deployed successfully!");
  console.log("Contract address:", address);
  
  // Save deployment info
  const hre = require("hardhat");
  const fs = require("fs");
  const deploymentInfo = {
    address: address,
    network: hre.network.name,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
  };
  
  fs.writeFileSync(
    "./deployment.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  
  console.log("\n📝 Deployment info saved to deployment.json");
  console.log("\nNext steps:");
  console.log("1. Copy the contract address above");
  console.log("2. Add it to .env.local in the root directory:");
  console.log("   NEXT_PUBLIC_CONTRACT_ADDRESS=" + address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Deployment failed:");
    console.error(error.message);
    if (error.message.includes("522") || error.message.includes("timeout")) {
      console.error("\n💡 Tip: RPC endpoint might be slow or unavailable.");
      console.error("Try setting a different SEPOLIA_RPC_URL in .env:");
      console.error("  SEPOLIA_RPC_URL=https://1rpc.io/sepolia");
      console.error("  or");
      console.error("  SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/demo");
    }
    process.exit(1);
  });

