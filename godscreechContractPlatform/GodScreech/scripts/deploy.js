// We require the Hardhat Runtime Environment explicitly here. This is optional
// but useful for running the script in a standalone fashion through `node <script>`.
//
// You can also run a script with `npx hardhat run <script>`. If you do that, Hardhat
// will compile your contracts, add the Hardhat Runtime Environment's members to the
// global scope, and execute the script.
const {ethers} = require("hardhat");

async function deployPlatformContracts() {
  const [owner] = await ethers.getSigners();
  //GodScreech token
  const GodScreechToken = await hre.ethers.getContractFactory("GodScreech");
  const godScreechToken = await GodScreechToken.deploy();
  await godScreechToken.deployed();
  await godScreechToken.mint(owner.address,"100000000000000000000000000");

  //GODI token
  const GODIToken = await ethers.getContractFactory("GODI");
  const godiToken = await GODIToken.deploy(godScreechToken.address);
  await godiToken.deployed();
  //factory
  const Factory = await ethers.getContractFactory("GodScreechFactory");
  const factory = await Factory.deploy();
  await factory.deployed();
  //yeld farm AMM
  const YeldFarm = await ethers.getContractFactory("GodScreechYeldFarm");
  const yeldFarm = await YeldFarm.deploy(godScreechToken.address, godiToken.address);
  await yeldFarm.deployed();
  //WETH
  const weth = await ethers.getContractAt("WBNB","0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd"); 
  
  //router AMM
  const Router = await ethers.getContractFactory("GodScreechRouter");
  const router = await Router.deploy(factory.address,weth.address);
  await router.deployed();
  //artist AMM conf
  const ArtistAMMConfig = await ethers.getContractFactory("ArtistAMMConfig");
  const artistAMMConfig = await ArtistAMMConfig.deploy(godScreechToken.address, weth.address , factory.address,yeldFarm.address, router.address);
  await artistAMMConfig.deployed();
  //artist Strat conf
  const ArtistStrategyConfig = await ethers.getContractFactory("ArtistStrategyConfig");
  const artistStrategyConfig = await ArtistStrategyConfig.deploy(artistAMMConfig.address);
  await artistStrategyConfig.deployed();
  //artist Vault conf
  const ArtistVaultConfig = await ethers.getContractFactory("ArtistVaultConfig");
  const artistVaultConfig = await ArtistVaultConfig.deploy(artistAMMConfig.address,artistStrategyConfig.address);
  await artistVaultConfig.deployed();
  const Zap = await ethers.getContractFactory("ZapUniswapV2");
  const zap = await Zap.deploy(router.address,weth.address);
  await zap.deployed();
  console.log("finished deployments");
  return { godScreechToken, godiToken, yeldFarm,factory, router, weth,artistAMMConfig, artistStrategyConfig, artistVaultConfig,zap, owner };
}

async function artistsManagerContractsConfigs({ godScreechToken, godiToken, yeldFarm,factory, router, weth,artistAMMConfig, artistStrategyConfig, artistVaultConfig,zap, owner }) {
  
  await godScreechToken.setOwner(yeldFarm.address);
  //expect(await godScreechToken.owner()).to.equals(yeldFarm.address)
  await yeldFarm.setArtistAMMManager(artistAMMConfig.address)
  await artistAMMConfig.setArtistStrategyConfManager(artistStrategyConfig.address)
  await artistStrategyConfig.setArtistVaultConfManager(artistVaultConfig.address)
  console.log("finisched artist Manager settings")
  
}



async function main() {
  
  let { godScreechToken, godiToken, yeldFarm,factory, router, weth,artistAMMConfig, artistStrategyConfig, artistVaultConfig,zap, owner } =await deployPlatformContracts();
  console.log(`godScreechToken: ${godScreechToken.address}\ngodiToken: ${godiToken.address}\nyeldFarm: ${yeldFarm.address}\nfactory: ${factory.address}\nrouter: ${router.address}\nweth: ${weth.address}\nartistAMMConfig: ${artistAMMConfig.address}\nartistStrategyConfig: ${artistStrategyConfig.address}\nartistVaultConfig: ${artistVaultConfig.address}\nzap ${zap.address}`);
  await artistsManagerContractsConfigs({ godScreechToken, godiToken, yeldFarm,factory, router, weth,artistAMMConfig, artistStrategyConfig, artistVaultConfig,zap, owner })
  


}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
