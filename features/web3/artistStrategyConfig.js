import { artistStrategyConfigABI } from "../config/abi";
import { getArtistConfigAddresses } from "../helpers/getNetworkData";

export const artistStrategyConfig = ({web3,artistAddress}) => {
    const {artistStrategyConfig} = getArtistConfigAddresses;

    return new Promise((resolve,reject)=>{
        const contract = new web3.eth.Contract(artistStrategyConfigABI,artistStrategyConfig);
        contract.methods.artistStrategy()
        .send({from:artistAddress})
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