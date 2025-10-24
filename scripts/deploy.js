const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("Starting deployment...");
  
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", hre.ethers.formatEther(balance), "ETH");

  // Deploy StudentIdentity contract
  console.log("\nDeploying StudentIdentity contract...");
  const StudentIdentity = await hre.ethers.getContractFactory("StudentIdentity");
  const studentIdentity = await StudentIdentity.deploy();
  
  await studentIdentity.waitForDeployment();
  const contractAddress = await studentIdentity.getAddress();
  
  console.log("StudentIdentity deployed to:", contractAddress);
  console.log("Transaction hash:", studentIdentity.deploymentTransaction().hash);

  // Save contract address to a file
  const deploymentInfo = {
    network: hre.network.name,
    contract: "StudentIdentity",
    address: contractAddress,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    blockNumber: studentIdentity.deploymentTransaction().blockNumber
  };

  const deploymentsDir = path.join(__dirname, "../deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir);
  }

  const deploymentPath = path.join(
    deploymentsDir,
    `${hre.network.name}-deployment.json`
  );

  fs.writeFileSync(
    deploymentPath,
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log("\nDeployment info saved to:", deploymentPath);
  console.log("\nIMPORTANT: Update your .env.local file with:");
  console.log(`NEXT_PUBLIC_CONTRACT_ADDRESS=${contractAddress}`);

  // Wait for block confirmations on non-local networks
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("\nWaiting for block confirmations...");
    await studentIdentity.deploymentTransaction().wait(5);
    console.log("Confirmed!");

    // Verify contract on Etherscan
    if (process.env.ETHERSCAN_API_KEY) {
      console.log("\nVerifying contract on Etherscan...");
      try {
        await hre.run("verify:verify", {
          address: contractAddress,
          constructorArguments: [],
        });
        console.log("Contract verified successfully!");
      } catch (error) {
        console.log("Error verifying contract:", error.message);
      }
    }
  }

  console.log("\nDeployment completed successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
