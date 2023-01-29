
const {ethers} = require("hardhat");


const artistPoolLiquidityIncrise = async () => {
    const [owner] = await ethers.getSigners();
    const artistAMMConfig = await ethers.getContractAt("ArtistAMMConfig","0x1B0089BdA4e67AF3Cc44E697bcAB9653341D0A86");
    
    const weth = await ethers.getContractAt("WBNB","0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd"); 

    const artistTokenAddress = await artistAMMConfig.artistsAMMBook(owner.address,0);
    const artistPairAddress = await artistAMMConfig.artistsAMMBook(owner.address,1);
   
    const artistToken = await ethers.getContractAt("ArtistToken", artistTokenAddress);
    const pair = await ethers.getContractAt("GodScreechPair", artistPairAddress);
    await weth.deposit({value:"90000000000000000"});
    await artistToken.mint(artistPairAddress,"400000000000000000000");
    await weth.transfer(artistPairAddress,"40000000000000000");
    await pair.sync();
    console.log("finisched liquidity incrise")
}

artistPoolLiquidityIncrise().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});