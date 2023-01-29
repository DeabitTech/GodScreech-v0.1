
const {ethers} = require("hardhat");
const artistFirstDeposit = async () =>{
    const [owner] = await ethers.getSigners();
    const artistStrategyConfig = await ethers.getContractAt("ArtistStrategyConfig","0x689951df885Cf9eedbd52640a7888a299f94e23C");
    const zap = await ethers.getContractAt("ZapUniswapV2","0xAA2775C889FEFa80FbEAe5Cc1DD9AdD7C6B3F0dd");
    const weth = await ethers.getContractAt("WBNB","0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd"); 
    const vaultAddress = await artistStrategyConfig.artistsVaultBook(owner.address,1);
    console.log("start deposit")
    const data = await zap.estimateSwap(vaultAddress,weth.address,"10000000000000000");
    const swapAmountOut = Array.from(data)[1].toString();
    await zap.zapInETH(vaultAddress,swapAmountOut, {value: "10000000000000000"} );

  // console.log('zap address:: ', zap.address)
  // console.log('vault address:: ', vaultAddress)
  // console.log('strat address:: ', strategyAddress)
  //const strategy = await ethers.getContractAt("StrategyCommonChefLP",strategyAddress);
  //const poolId =await strategy.poolId();
  console.log("finished deposit")
}

artistFirstDeposit().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });