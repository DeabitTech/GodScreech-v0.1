import { erc20ABI} from '../config';
import BigNumber from 'bignumber.js';

import { ethers } from 'ethers'


export const approval = ({wallet, address, tokenAddress, contractAddress, dispatch}) => {
    return new Promise((resolve,reject)=>{

        const contract = new ethers.Contract(tokenAddress,erc20ABI,wallet);
        contract.deployed();
        contract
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