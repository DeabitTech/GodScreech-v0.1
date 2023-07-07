import { artistVaultConfigABI } from "../config/abi";
import { getArtistConfigAddresses } from "../helpers/getNetworkData";
import { estimateGas } from "./estimateGas";
export const artistVaultConfig = (web3,tokenName,tokenSymbol,artistAddress) => {
    const {artistVaultConfigManager} = getArtistConfigAddresses;
    const gasPrice = web3.utils.toWei('20', 'gwei');
    return new Promise((resolve,reject)=>{
        const contract = new web3.eth.Contract(artistVaultConfigABI,artistVaultConfigManager);
        estimateGas(web3,contract,artistAddress,"artistVault",tokenName,tokenSymbol).then(txPrices=>{
            console.log("arrivo quii dentro", txPrices);
            contract.methods.artistVault(tokenName,tokenSymbol)
            .send({from:artistAddress,gas:txPrices.estimateGas,gasPrice:txPrices?.gasPrice})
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
    })
}