import { artistVaultConfigABI } from "../config/abi";
import { getArtistConfigAddresses } from "../helpers/getNetworkData";

export const artistAMMConfig = ({web3,tokenName,tokenSymbol,artistAddress}) => {
    const {artistVaultConfig} = getArtistConfigAddresses;

    return new Promise((resolve,reject)=>{
        const contract = new web3.eth.Contract(artistAMMConfigABI,artistAMMConfig);
        contract.methods.artistVault(tokenName,tokenSymbol)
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