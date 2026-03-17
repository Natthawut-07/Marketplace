const hre = require("hardhat");

async function main() {
  const IconMarketplace = await hre.ethers.getContractFactory("IconMarketplace");
  const iconMarketplace = await IconMarketplace.deploy();

  await iconMarketplace.waitForDeployment();
  const deployedAddress = await iconMarketplace.getAddress();

  console.log("IconMarketplace deployed to:", deployedAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
