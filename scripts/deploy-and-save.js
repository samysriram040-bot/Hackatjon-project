const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("\n🚀 Starting deployment...\n");

  // Deploy the contract
  const StudentIdentity = await hre.ethers.getContractFactory("StudentIdentity");
  const studentIdentity = await StudentIdentity.deploy();
  await studentIdentity.deployed();

  const contractAddress = studentIdentity.address;
  console.log("✅ StudentIdentity deployed to:", contractAddress);

  // Save deployment info
  const deploymentInfo = {
    contractAddress: contractAddress,
    network: hre.network.name,
    deploymentTime: new Date().toISOString(),
    blockNumber: await hre.ethers.provider.getBlockNumber(),
  };

  const deploymentsDir = path.join(__dirname, "..", "deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  const deploymentPath = path.join(deploymentsDir, `${hre.network.name}.json`);
  fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
  console.log("📝 Deployment info saved to:", deploymentPath);

  // Update or create .env.local
  const envPath = path.join(__dirname, "..", ".env.local");
  let envContent = "";

  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, "utf8");
  }

  const envLines = envContent.split("\n");
  let addressUpdated = false;

  for (let i = 0; i < envLines.length; i++) {
    if (envLines[i].startsWith("NEXT_PUBLIC_CONTRACT_ADDRESS=")) {
      envLines[i] = `NEXT_PUBLIC_CONTRACT_ADDRESS=${contractAddress}`;
      addressUpdated = true;
    }
  }

  if (!addressUpdated) {
    if (!envContent.includes("NEXT_PUBLIC_PROJECT_ID=")) {
      envLines.push("NEXT_PUBLIC_PROJECT_ID=demo-project-id");
    }
    envLines.push(`NEXT_PUBLIC_CONTRACT_ADDRESS=${contractAddress}`);
    if (!envContent.includes("NEXT_PUBLIC_IPFS_GATEWAY=")) {
      envLines.push("NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/");
    }
  }

  fs.writeFileSync(envPath, envLines.filter(line => line !== "").join("\n") + "\n");
  console.log("✅ .env.local updated with contract address");

  console.log("\n🎉 Deployment complete!\n");
  console.log("Contract Address:", contractAddress);
  console.log("\n📋 Next steps:");
  console.log("1. Your contract is deployed");
  console.log("2. .env.local has been updated");
  console.log("3. You can now use the application at http://localhost:3000");
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
