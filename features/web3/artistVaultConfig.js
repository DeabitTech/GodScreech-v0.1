import { artistVaultConfigABI } from "../config/abi";
import { getArtistConfigAddresses } from "../helpers/getNetworkData";

export const artistVaultConfig = (web3,tokenName,tokenSymbol,artistAddress) => {
    const {artistVaultConfigManager} = getArtistConfigAddresses;

    return new Promise((resolve,reject)=>{
        const contract = new web3.eth.Contract(artistVaultConfigABI,artistVaultConfigManager);
        contract.methods.artistVault(tokenName,tokenSymbol)
        .send({from:artistAddress,gas:1800000})
        .on('transactionHash', function (hash) {
            alert(`yee ${hash}`)
             
                
            })
            .on('receipt', function (receipt) {
                resolve();
            })
            .on('error', function (error) {
                reject(error);
            })
            .catch(error => {
                reject(error);
            })
    })
}