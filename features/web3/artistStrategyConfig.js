import { artistStrategyConfigABI } from "../config/abi";
import { getArtistConfigAddresses } from "../helpers/getNetworkData";
import { estimateGas } from "./estimateGas";
export const artistStrategyConfig = (web3,artistAddress) => {
    const {artistStrategyConfigManager} = getArtistConfigAddresses;
    const gasPrice = web3.utils.toWei('10', 'gwei');
    return new Promise((resolve,reject)=>{
        const contract = new web3.eth.Contract(artistStrategyConfigABI,artistStrategyConfigManager);
        estimateGas(web3,contract,artistAddress,"artistStrategy").then(txPrices=>{
            console.log("arrivo quii dentro", txPrices);
            contract.methods.artistStrategy()
            .send({from:artistAddress,gas:txPrices.estimateGas,gasPrice:txPrices.gasPrice})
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

export const getCoupleArtistVaultConfig = (web3,artistAddress) => {
    const {artistStrategyConfigManager} = getArtistConfigAddresses;
    const contract = new web3.eth.Contract(artistStrategyConfigABI,artistStrategyConfigManager);
    const artistCoupleAMMConfig = contract.methods.getArtistVaultBook().call({from:artistAddress});
  
    return artistCoupleAMMConfig;
}