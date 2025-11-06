const { ethers } = require("ethers");

// สร้าง wallet ใหม่
const wallet = ethers.Wallet.createRandom();

console.log("=".repeat(60));
console.log("NEW WALLET CREATED");
console.log("=".repeat(60));
console.log("Address:", wallet.address);
console.log("Private Key:", wallet.privateKey);
console.log("=".repeat(60));
console.log("\n⚠️  IMPORTANT:");
console.log("1. Copy the Private Key above");
console.log("2. Paste it into contracts/.env file as PRIVATE_KEY");
console.log("3. Get Sepolia ETH from faucet:");
console.log("   https://sepoliafaucet.com/");
console.log("   Enter address:", wallet.address);
console.log("\n⚠️  SECURITY WARNING:");
console.log("- Never share your private key");
console.log("- Keep .env file secret");
console.log("- This is a test wallet only");
console.log("=".repeat(60));

