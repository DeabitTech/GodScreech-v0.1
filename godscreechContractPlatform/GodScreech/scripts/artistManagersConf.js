const {ethers} = require("hardhat");
const artistAMMManagerConfig = async () =>{
    const artistAMMConfig = await ethers.getContractAt("ArtistAMMConfig","0x1B0089BdA4e67AF3Cc44E697bcAB9653341D0A86");
    
    await artistAMMConfig.artistConf("UMASTR","UMSTR")
    console.log("finisched first artist Manager settings")
  
}

const artistStrategyManagerConfig = async () =>{
    const artistStrategyConfig = await ethers.getContractAt("ArtistStrategyConfig","0x689951df885Cf9eedbd52640a7888a299f94e23C");
    await artistStrategyConfig.artistStrategy();
    console.log("finisched second artist Manager settings")
}
const artistVaultManagerConfig = async () =>{
    const artistVaultConfig = await ethers.getContractAt("ArtistVaultConfig","0xaCEBb7089575E04afF78eDA6eD8f8f0D8214434a");
    await artistVaultConfig.artistVault(`GodScreechUMSTR-BNB-LP`,`GodScreechUMSTR-BNB-LP`)
    console.log("finisched third artist Manager settings")
}

artistAMMManagerConfig().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});


artistStrategyManagerConfig().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});

artistVaultManagerConfig().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});



  