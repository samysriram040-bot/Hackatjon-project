const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  // Read deployment info
  const deploymentPath = path.join(
    __dirname,
    "../deployments",
    `${hre.network.name}-deployment.json`
  );

  if (!fs.existsSync(deploymentPath)) {
    console.error("Deployment file not found. Please deploy the contract first.");
    process.exit(1);
  }

  const deployment = JSON.parse(fs.readFileSync(deploymentPath, "utf8"));
  const contractAddress = deployment.address;

  console.log("Contract address:", contractAddress);

  // Get contract instance
  const StudentIdentity = await hre.ethers.getContractFactory("StudentIdentity");
  const contract = StudentIdentity.attach(contractAddress);

  // Get signer
  const [admin] = await hre.ethers.getSigners();
  console.log("Admin address:", admin.address);

  // Verifier details (you can modify these)
  const verifierAddress = process.env.VERIFIER_ADDRESS || admin.address;
  const institutionName = process.env.INSTITUTION_NAME || "Sample University";

  console.log("\nAdding verifier...");
  console.log("Verifier address:", verifierAddress);
  console.log("Institution:", institutionName);

  const tx = await contract.addVerifier(verifierAddress, institutionName);
  console.log("Transaction hash:", tx.hash);
  
  await tx.wait();
  console.log("Verifier added successfully!");

  // Verify the verifier was added
  const verifierInfo = await contract.getVerifier(verifierAddress);
  console.log("\nVerifier Info:");
  console.log("Institution Name:", verifierInfo[0]);
  console.log("Is Active:", verifierInfo[1]);
  console.log("Verification Count:", verifierInfo[3].toString());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
