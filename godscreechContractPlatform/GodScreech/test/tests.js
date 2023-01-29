const {
  time,
  loadFixture,
} = require("@nomicfoundation/hardhat-network-helpers");
const { anyValue } = require("@nomicfoundation/hardhat-chai-matchers/withArgs");
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GoodScreech deployments...", function () {
  // We define a fixture to reuse the same setup in every test.
  // We use loadFixture to run this setup once, snapshot that state,
  // and reset Hardhat Network to that snapshot in every test.
  async function deployGodScreechContactsFixture() {
    
    // Contracts are deployed using the first signer/account by default
    const [owner, otherAccount] = await ethers.getSigners();

    //GodScreech token
    const GodScreechToken = await ethers.getContractFactory("GodScreech");
    const godScreechToken = await GodScreechToken.deploy();

    //GODI token
    const GODIToken = await ethers.getContractFactory("GODI");
    const godiToken = await GODIToken.deploy(godScreechToken.address);

    //factory
    const Factory = await ethers.getContractFactory("GodScreechFactory");
    const factory = await Factory.deploy();
    
    //yeld farm AMM
    const YeldFarm = await ethers.getContractFactory("GodScreechYeldFarm");
    const yeldFarm = await YeldFarm.deploy(godScreechToken.address, godiToken.address);

    //WETH
    const WETH = await ethers.getContractFactory("WETH");
    const weth = await WETH.deploy(); 

    //router AMM
    const Router = await ethers.getContractFactory("GodScreechRouter");
    const router = await Router.deploy(factory.address,weth.address);

    //artist AMM conf
    const ArtistAMMConfig = await ethers.getContractFactory("ArtistAMMConfig");
    const artistAMMConfig = await ArtistAMMConfig.deploy(godScreechToken.address, weth.address , factory.address,yeldFarm.address, router.address);

    //artist Strat conf
    const ArtistStrategyConfig = await ethers.getContractFactory("ArtistStrategyConfig");
    const artistStrategyConfig = await ArtistStrategyConfig.deploy(artistAMMConfig.address);

    //artist Vault conf
    const ArtistVaultConfig = await ethers.getContractFactory("ArtistVaultConfig");
    const artistVaultConfig = await ArtistVaultConfig.deploy(artistAMMConfig.address,artistStrategyConfig.address);

    const Zap = await ethers.getContractFactory("ZapUniswapV2");
    const zap = await Zap.deploy(router.address,weth.address);
    
    return { godScreechToken, godiToken, yeldFarm,factory, router, weth,artistAMMConfig, artistStrategyConfig, artistVaultConfig,zap, owner,  otherAccount };
  }

  describe("Deployment", function () {
    it("Having a right name? GOS", async function () {
      const { godScreechToken } = await loadFixture(deployGodScreechContactsFixture);
      //console.log("GOS deployed on ", godScreechToken.address);
      
      expect(await godScreechToken.name()).to.equal("GodScreech");
    });

    it("Having a right name? GODI", async function () {
      const { godiToken } = await loadFixture(deployGodScreechContactsFixture);

      expect(await godiToken.name()).to.equal("GODI");
    });

    it("Having a right values Yeld Farm", async function () {
      const { yeldFarm,godiToken,godScreechToken } = await loadFixture(deployGodScreechContactsFixture);

      await yeldFarm.updatePool(0);
      expect(await yeldFarm.godi()).to.equal(godiToken.address);
      expect(await yeldFarm.godScreech()).to.equal(godScreechToken.address);
      expect(Array.from(await yeldFarm.poolInfo(0))[0]).to.equals(godScreechToken.address)
    });

    it("Having a right values farm AMM", async function () {
      const { factory } = await loadFixture(deployGodScreechContactsFixture);

      //console.log(factory.address)
      //expect(await factory.feeToSetter()).to.equals(owner.address)
    });

    it("Having a right values on router", async function () {
      const { router, weth } = await loadFixture(deployGodScreechContactsFixture);

      //console.log(router.address)
      expect(await router.WETH()).to.equals(weth.address);
    });

    it("Having a right artist conf and having a fun", async function () {
      const { artistAMMConfig,yeldFarm,artistStrategyConfig, artistVaultConfig,owner,weth, zap,otherAccount,godScreechToken,router } = await loadFixture(deployGodScreechContactsFixture);
      await godScreechToken.setOwner(yeldFarm.address);
      expect(await godScreechToken.owner()).to.equals(yeldFarm.address)
      await yeldFarm.setArtistAMMManager(artistAMMConfig.address)
      await artistAMMConfig.setArtistStrategyConfManager(artistStrategyConfig.address)
      await artistStrategyConfig.setArtistVaultConfManager(artistVaultConfig.address)
      
      expect(await yeldFarm.artistAMMManager()).to.equals(artistAMMConfig.address);
      
      expect(await artistAMMConfig.artistStrategyConfManager()).to.equals(artistStrategyConfig.address);
      expect(await artistStrategyConfig.artistVaultConfManager()).to.equals(artistVaultConfig.address);
      //console.log(await artistAMMConfig.artistStrategyConfManager(), artistAMMConfig.address)
      await expect(artistAMMConfig.artistConf("WWE","WWE",{gasPrice: 5000000000000})).not.to.be.reverted;
     
      await expect(artistStrategyConfig.artistStrategy()).not.to.be.reverted;
      await expect(artistVaultConfig.artistVault(`GodScreechWWE-BNB-LP`,`GodScreechWWE-BNB-LP`))
      const artistTokenAddress = await artistAMMConfig.artistsAMMBook(owner.address,0);
      const artistPairAddress = await artistAMMConfig.artistsAMMBook(owner.address,1);
      const vaultAddress = await artistStrategyConfig.artistsVaultBook(owner.address,1);
      const strategyAddress = await artistStrategyConfig.artistsVaultBook(owner.address,0);
      const artistToken = await ethers.getContractAt("ArtistToken", artistTokenAddress);
      const pair = await ethers.getContractAt("GodScreechPair", artistPairAddress);
      await weth.deposit({value:"90000000000000000"});
      await artistToken.mint(artistPairAddress,"400000000000000000000");
      await weth.transfer(artistPairAddress,"40000000000000000");
      await pair.sync();
      //console.log(await pair.getReserves());

      const data = await zap.estimateSwap(vaultAddress,weth.address,"10000000000000000");
      const swapAmountOut = Array.from(data)[1].toString();

      // console.log('zap address:: ', zap.address)
      // console.log('vault address:: ', vaultAddress)
      // console.log('strat address:: ', strategyAddress)
      const strategy = await ethers.getContractAt("StrategyCommonChefLP",strategyAddress);
      const poolId =await strategy.poolId();
      await zap.zapInETH(vaultAddress,swapAmountOut, {value: "10000000000000000",gasPrice: 5000000000000} );

    
      //console.log(await yeldFarm.userInfo(poolId,strategyAddress));
      const data1 = await zap.estimateSwap(vaultAddress,weth.address,"10000000000000000");
      const swapAmountOut1 = Array.from(data1)[1].toString();
      await zap.zapInETH(vaultAddress,swapAmountOut1, {value: "10000000000000000",gasPrice: 5000000000000} );
      //console.log(`deposited: ${Array.from(await yeldFarm.userInfo(poolId,strategyAddress))[0]}\nerned: ${Array.from(await yeldFarm.userInfo(poolId,strategyAddress))[1]} `);
      const data2 = await zap.estimateSwap(vaultAddress,weth.address,"10000000000000000");
      const swapAmountOut2 = Array.from(data2)[1].toString();
      await zap.zapInETH(vaultAddress,swapAmountOut2, {value: "10000000000000000",gasPrice: 5000000000000} );
      let wethBalAfterDeposit = await weth.balanceOf(owner.address);
      let [deposited, earned] = Array.from(await yeldFarm.userInfo(poolId,strategyAddress))
      console.log(`deposited: ${deposited}\nerned: ${earned}\nbalance: ${wethBalAfterDeposit} `);
      const reserves = await pair.getReserves();
      let [reserve0, reserve1] = Array.from(reserves);
      
      let swapAmoutOut = await router.getAmountOut(deposited,reserve0,reserve1);
      //console.log('let me see ', swapAmountOut)
      let swapAmountOutMin = swapAmoutOut - swapAmoutOut * 0.5; 
      let vault = await ethers.getContractAt("Vault",vaultAddress);
      await vault.approve(zap.address,deposited);
      await zap.zapOutAndSwap(vaultAddress,deposited,weth.address,swapAmountOutMin, {gasPrice: 5000000000000});
      let [depositedAfter, earnedAfter] = Array.from(await yeldFarm.userInfo(poolId,strategyAddress))

      let wethBalAfterWithdraw = await weth.balanceOf(owner.address);
      console.log(`deposited: ${depositedAfter}\nerned: ${earnedAfter}\nbalance: ${wethBalAfterWithdraw} `);
    });


    it("Having a right artist conf and having a fun with token for token swap", async function () {
      const { artistAMMConfig,yeldFarm,artistStrategyConfig, artistVaultConfig,owner,weth, zap,otherAccount,godScreechToken,router } = await loadFixture(deployGodScreechContactsFixture);
      console.log("arrivo qui")
      await godScreechToken.setOwner(yeldFarm.address);
      expect(await godScreechToken.owner()).to.equals(yeldFarm.address)
      await yeldFarm.setArtistAMMManager(artistAMMConfig.address)
      await artistAMMConfig.setArtistStrategyConfManager(artistStrategyConfig.address)
      await artistStrategyConfig.setArtistVaultConfManager(artistVaultConfig.address)
      expect(await yeldFarm.artistAMMManager()).to.equals(artistAMMConfig.address);
      
      expect(await artistAMMConfig.artistStrategyConfManager()).to.equals(artistStrategyConfig.address);
      expect(await artistStrategyConfig.artistVaultConfManager()).to.equals(artistVaultConfig.address);
      //console.log(await artistAMMConfig.artistStrategyConfManager(), artistAMMConfig.address)
      await expect(artistAMMConfig.artistConf("WWE","WWE",{gasPrice: 5000000000000})).not.to.be.reverted;
     
      await expect(artistStrategyConfig.artistStrategy()).not.to.be.reverted;
      await expect(artistVaultConfig.artistVault(`GodScreechWWE-BNB-LP`,`GodScreechWWE-BNB-LP`))
      const artistTokenAddress = await artistAMMConfig.artistsAMMBook(owner.address,0);
      const artistPairAddress = await artistAMMConfig.artistsAMMBook(owner.address,1);
      const vaultAddress = await artistStrategyConfig.artistsVaultBook(owner.address,1);
      const strategyAddress = await artistStrategyConfig.artistsVaultBook(owner.address,0);
      const artistToken = await ethers.getContractAt("ArtistToken", artistTokenAddress);
      const pair = await ethers.getContractAt("GodScreechPair", artistPairAddress);
      await weth.deposit({value:"90000000000000000"});
      await artistToken.mint(artistPairAddress,"800000000000000000000");
      await artistToken.mint(owner.address,"400000000000000000000");
      await weth.transfer(artistPairAddress,"80000000000000000");
      await pair.sync();
      //console.log(await pair.getReserves());

      const data = await zap.estimateSwap(vaultAddress,artistToken.address,"10000000000000000");
      const swapAmountOut = Array.from(data)[1].toString();

      // console.log('zap address:: ', zap.address)
      // console.log('vault address:: ', vaultAddress)
      // console.log('strat address:: ', strategyAddress)
      const strategy = await ethers.getContractAt("StrategyCommonChefLP",strategyAddress);
      const poolId =await strategy.poolId();
      await artistToken.approve(zap.address,"100000000000000000");
      await zap.zapIn(vaultAddress,swapAmountOut, artistToken.address,"10000000000000000");
      
    
      //console.log(await yeldFarm.userInfo(poolId,strategyAddress));
      const data1 = await zap.estimateSwap(vaultAddress,artistToken.address,"10000000000000000");
      const swapAmountOut1 = Array.from(data1)[1].toString();
     
      await zap.zapIn(vaultAddress,swapAmountOut1, artistToken.address,"10000000000000000");
      //console.log(`deposited: ${Array.from(await yeldFarm.userInfo(poolId,strategyAddress))[0]}\nerned: ${Array.from(await yeldFarm.userInfo(poolId,strategyAddress))[1]} `);
      const data2 = await zap.estimateSwap(vaultAddress,artistToken.address,"10000000000000000");
      const swapAmountOut2 = Array.from(data2)[1].toString();
     
      await zap.zapIn(vaultAddress,swapAmountOut2, artistToken.address,"10000000000000000");
      
      let wethBalAfterDeposit = await weth.balanceOf(owner.address);
      let [deposited, earned] = Array.from(await yeldFarm.userInfo(poolId,strategyAddress))
      console.log(`deposited: ${deposited}\nerned: ${earned}\nbalance: ${wethBalAfterDeposit} `);
      const reserves = await pair.getReserves();
      let [reserve0, reserve1] = Array.from(reserves);
      console.log(reserve0,reserve1)
      let swapAmoutOut = await router.getAmountOut(deposited,reserve0,reserve1);
      //console.log('let me see ', swapAmountOut)
      let swapAmountOutMin = swapAmoutOut - swapAmoutOut * 0.5; 
      let vault = await ethers.getContractAt("Vault",vaultAddress);
      await vault.approve(zap.address,deposited);
      await zap.zapOutAndSwap(vaultAddress,deposited,weth.address,swapAmountOutMin.toFixed(), {gasPrice: 5000000000000});
      let [depositedAfter, earnedAfter] = Array.from(await yeldFarm.userInfo(poolId,strategyAddress))

      let wethBalAfterWithdraw = await weth.balanceOf(owner.address);
      console.log(`deposited: ${depositedAfter}\nerned: ${earnedAfter}\nbalance: ${wethBalAfterWithdraw} `);
    });


    // it("Having a right artist conf and having a fun with token for token swap", async function () {
    //   const { artistAMMConfig,yeldFarm,artistStrategyConfig, artistVaultConfig,owner,weth, zap,otherAccount,godScreechToken,router } = await loadFixture(deployGodScreechContactsFixture);
    //   console.log("arrivo qui")
    //   await godScreechToken.mint(owner.address,"400000000000000000000");
    //   await godScreechToken.setOwner(yeldFarm.address);
    //   expect(await godScreechToken.owner()).to.equals(yeldFarm.address)
    //   await yeldFarm.setArtistAMMManager(artistAMMConfig.address)
    //   await artistAMMConfig.setArtistStrategyConfManager(artistStrategyConfig.address)
    //   await artistStrategyConfig.setArtistVaultConfManager(artistVaultConfig.address)
    //   expect(await yeldFarm.artistAMMManager()).to.equals(artistAMMConfig.address);
      
    //   expect(await artistAMMConfig.artistStrategyConfManager()).to.equals(artistStrategyConfig.address);
    //   expect(await artistStrategyConfig.artistVaultConfManager()).to.equals(artistVaultConfig.address);
    //   //console.log(await artistAMMConfig.artistStrategyConfManager(), artistAMMConfig.address)
    //   await expect(artistAMMConfig.artistConf("WWE","WWE",{gasPrice: 5000000000000})).not.to.be.reverted;
     
    //   await expect(artistStrategyConfig.artistStrategy()).not.to.be.reverted;
    //   await expect(artistVaultConfig.artistVault(`GodScreechWWE-BNB-LP`,`GodScreechWWE-BNB-LP`))
    //   const artistTokenAddress = await artistAMMConfig.artistsAMMBook(owner.address,0);
    //   const artistPairAddress = await artistAMMConfig.artistsAMMBook(owner.address,1);
    //   const vaultAddress = await artistStrategyConfig.artistsVaultBook(owner.address,1);
    //   const strategyAddress = await artistStrategyConfig.artistsVaultBook(owner.address,0);
    //   const artistToken = await ethers.getContractAt("ArtistToken", artistTokenAddress);
    //   const pair = await ethers.getContractAt("GodScreechPair", artistPairAddress);
    //   await weth.deposit({value:"90000000000000000"});
    //   await artistToken.mint(artistPairAddress,"800000000000000000000");
      
    //   await weth.transfer(artistPairAddress,"80000000000000000");
    //   await pair.sync();
    //   //console.log(await pair.getReserves());

    //   const data = await zap.estimateSwap(vaultAddress,godScreechToken.address,"10000000000000000");
    //   const swapAmountOut = Array.from(data)[1].toString();

    //   // console.log('zap address:: ', zap.address)
    //   // console.log('vault address:: ', vaultAddress)
    //   // console.log('strat address:: ', strategyAddress)
    //   const strategy = await ethers.getContractAt("StrategyCommonChefLP",strategyAddress);
    //   const poolId =await strategy.poolId();
    //   await artistToken.approve(zap.address,"100000000000000000");
    //   await zap.zapIn(vaultAddress,swapAmountOut, godScreechToken.address,"10000000000000000");
      
    
    //   //console.log(await yeldFarm.userInfo(poolId,strategyAddress));
    //   const data1 = await zap.estimateSwap(vaultAddress,godScreechToken.address,"10000000000000000");
    //   const swapAmountOut1 = Array.from(data1)[1].toString();
     
    //   await zap.zapIn(vaultAddress,swapAmountOut1, godScreechToken.address,"10000000000000000");
    //   //console.log(`deposited: ${Array.from(await yeldFarm.userInfo(poolId,strategyAddress))[0]}\nerned: ${Array.from(await yeldFarm.userInfo(poolId,strategyAddress))[1]} `);
    //   const data2 = await zap.estimateSwap(vaultAddress,godScreechToken.address,"10000000000000000");
    //   const swapAmountOut2 = Array.from(data2)[1].toString();
     
    //   await zap.zapIn(vaultAddress,swapAmountOut2, godScreechToken.address,"10000000000000000");
      
    //   let wethBalAfterDeposit = await weth.balanceOf(owner.address);
    //   let [deposited, earned] = Array.from(await yeldFarm.userInfo(poolId,strategyAddress))
    //   console.log(`deposited: ${deposited}\nerned: ${earned}\nbalance: ${wethBalAfterDeposit} `);
    //   const reserves = await pair.getReserves();
    //   let [reserve0, reserve1] = Array.from(reserves);
    //   console.log(reserve0,reserve1)
    //   let swapAmoutOut = await router.getAmountOut(deposited,reserve0,reserve1);
    //   //console.log('let me see ', swapAmountOut)
    //   let swapAmountOutMin = swapAmoutOut - swapAmoutOut * 0.5; 
    //   let vault = await ethers.getContractAt("Vault",vaultAddress);
    //   await vault.approve(zap.address,deposited);
    //   await zap.zapOutAndSwap(vaultAddress,deposited,weth.address,swapAmountOutMin.toFixed(), {gasPrice: 5000000000000});
    //   let [depositedAfter, earnedAfter] = Array.from(await yeldFarm.userInfo(poolId,strategyAddress))

    //   let wethBalAfterWithdraw = await weth.balanceOf(owner.address);
    //   console.log(`deposited: ${depositedAfter}\nerned: ${earnedAfter}\nbalance: ${wethBalAfterWithdraw} `);
    // });


    
  });



  
});
