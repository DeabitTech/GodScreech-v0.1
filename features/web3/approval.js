import { erc20ABI} from '../config';
import BigNumber from 'bignumber.js';

import { ethers } from 'ethers'


export const approval = ({web3, wallet, address, tokenAddress, contractAddress, dispatch}) => {
    return new Promise((resolve,reject)=>{

        const contract = new web3.eth.Contract(erc20ABI,tokenAddress);
     
        contract.methods
        .approve(contractAddress, '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff')
        .on('transactionHash', function (hash) {
            alert(`yee ${hash}`)
             
                
            })
            .on('receipt', function (receipt) {
                resolve(new BigNumber('Infinity').toNumber());
            })
            .on('error', function (error) {
                reject(error);
            })
            .catch(error => {
                reject(error);
            })
            
    });
}