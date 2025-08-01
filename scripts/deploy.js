const hre = require("hardhat");

async function main() {
  console.log("Deploying MyCoin contract...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", hre.ethers.formatEther(balance), "ETH");

  const MyCoin = await hre.ethers.getContractFactory("MyCoin");
  const myCoin = await MyCoin.deploy();

  await myCoin.waitForDeployment();

  const contractAddress = await myCoin.getAddress();
  console.log("MyCoin deployed to:", contractAddress);

  const totalSupply = await myCoin.totalSupply();
  const formattedSupply = hre.ethers.formatEther(totalSupply);
  console.log("Total supply:", formattedSupply, "MYC");

  const ownerBalance = await myCoin.balanceOf(deployer.address);
  const formattedBalance = hre.ethers.formatEther(ownerBalance);
  console.log("Owner balance:", formattedBalance, "MYC");

  console.log("\nContract deployed successfully!");
  console.log("Contract address:", contractAddress);
  console.log("Owner address:", deployer.address);
  
  return {
    contract: myCoin,
    address: contractAddress,
    owner: deployer.address
  };
}

if (require.main === module) {
  main()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

module.exports = main;