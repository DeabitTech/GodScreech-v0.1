const {ethers} = require("hardhat");
const artistAMMManagerConfig = async () =>{
    const artistAMMConfig = await ethers.getContractAt("ArtistAMMConfig","0xb2239cf166951d4969E1915Eba12f92f035369aF");
    
    await artistAMMConfig.artistConf("UMASTR","UMSTR")
    console.log("finisched first artist Manager settings")
  
}

const artistStrategyManagerConfig = async () =>{
    const artistStrategyConfig = await ethers.getContractAt("ArtistStrategyConfig","0x3B9C8AAE34E5Ddc3cC000D055dA63e9aeE603A7f");
    await artistStrategyConfig.artistStrategy();
    console.log("finisched second artist Manager settings")
}
const artistVaultManagerConfig = async () =>{
    const artistVaultConfig = await ethers.getContractAt("ArtistVaultConfig","0xbcc694d324fa80B6302d1BE9a8FaA39aCf1089d8");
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



  