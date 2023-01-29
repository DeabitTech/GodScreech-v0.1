import { vaultABI} from '../config';
import { ethers } from 'ethers';

export const deposit = async ({wallet,address,isAll,amount,contractAddress,dispatch}) => {
    const contract = ethers.Contract(vaultABI,contractAddress,wallet);
    const data = await _deposit({isAll,amount,contract,dispatch});
    return data;
}

const _deposit = ({isAll,amount,contract,dispatch}) => {
    return new Promise((resolve,reject)=>{
        if(isAll){
            contract
                .depositAll()
                
                .on('transactionHash', hash => {
                    
                })
                .on('receipt', receipt => resolve())
                .on('error', error => {
                    reject(error)
                })
                .catch(error => {
                    reject(error)
                })
        }
        else {
            contract
                .deposit(amount)
                
                .on('transactionHash', hash => {
                    
                })
                .on('receipt', receipt => resolve())
                .on('error', error => {
                    reject(error)
                })
                .catch(error => {
                    reject(error)
                })
        }
    })
}