import { artistAMMConfigABI } from "../config/abi";
import { getArtistConfigAddresses } from "../helpers/getNetworkData";
import { estimateGas } from "./estimateGas";

export const artistAMMConfig = (web3,tokenName,tokenSymbol,artistAddress) => {
    const {artistAMMConfig} = getArtistConfigAddresses;
    console.log("arrivo quii ");
    return new Promise((resolve,reject)=>{
        const contract = new web3.eth.Contract(artistAMMConfigABI,artistAMMConfig);
        estimateGas(web3,contract,artistAddress,"artistConf",tokenName,tokenSymbol).then(txPrices=>{
            console.log("arrivo quii dentro", txPrices);
            contract.methods.artistConf(tokenName,tokenSymbol)
            .send({from:artistAddress,gas:txPrices.estimateGas,gasPrice:txPrices.gasPrice})//4800000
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


export const getCoupleArtistAMMConfig = ({web3,artistAddress}) => {
    const {artistAMMConfig} = getArtistConfigAddresses;
    const contract = new web3.eth.Contract(artistAMMConfigABI,artistAMMConfig);
    const artistCoupleAMMConfig = contract.methods.getArtistAMMBook().call({from:artistAddress});
    return artistCoupleAMMConfig;

        
    

}