import { ethers } from 'ethers';
import { bnbVaultABI } from '../config';
//import { enqueueSnackbar } 

export const depositNativeCoin = async ({ wallet, address, amount, contractAddress, dispatch }) => {
  const contract = ethers.Contract(bnbVaultABI, contractAddress,wallet);
  const data = await _deposit({ contract, amount, address, dispatch });
  return data;
};

const _deposit = ({ contract, amount, address, dispatch }) => {
  return new Promise((resolve, reject) => {
    contract
      .depositBNB()
      .send({ from: address, value: amount })
      .on('transactionHash', function (hash) {
       
        dispatch(
            //alert('deposit native coin effettuato ueee')
        );
      })
      .on('receipt', function (receipt) {
      
        resolve();
      })
      .on('error', function (error) {
        console.log(error);
        reject(error);
      })
      .catch(error => {
        console.log(error);
        reject(error);
      });
  });
};