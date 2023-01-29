require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    compilers: [
      {
        version: "0.5.1",
        settings: {
          optimizer: {
            enabled: true,
            runs: 10,
          },
          evmVersion: "istanbul"
        },

      },
      {
        version: "0.7.6",
        settings: {
            optimizer: {
            enabled: true,
            runs: 10,
          },
          evmVersion: "istanbul"
        },
      },
      {
        version: "0.8.7",
        settings: {
            optimizer: {
            enabled: true,
            runs: 10,
          },
          evmVersion: "istanbul"
        },
        
      },
      {
        version: "0.4.19",
        settings: {
            optimizer: {
            enabled: true,
            runs: 10,
          },
          evmVersion: "istanbul"
        },
        
      },
    ],
  },

  networks: {
    bsc_testnet:{
      url:"https://bsc-testnet.public.blastapi.io",
      accounts:["0x6ba12a4af139655c2dcc7b510cbb598e49be29f0ee6900d560ab5b86d6381b34"]

    },
    hardhat:{
      gas:"auto",
      
    }
  }
};
