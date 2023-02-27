import { uniV3ZapABI } from '../config';
//import { enqueueSnackbar }
import { estimateGas } from "./estimateGas";
export const zapDeposit = async ({
    web3,
  address,
  vaultAddress,
  isETH,
  tokenAddress,
  tokenAmount,
  zapAddress,
  swapAmountOutMin,
  dispatch,
}) => {

  const contract = new web3.eth.Contract(uniV3ZapABI,zapAddress);
  const gasPrice = await web3.eth.getGasPrice();
//   const gasEstimate = await contract.methods.zapInETH().estimateGas({ from: address },"latest");
//   console.log("gasPrice: ", gasPrice, gasEstimate)
  const data = await _zapDeposit({
    contract,
    gasPrice,
   // gasEstimate,
    address,
    vaultAddress,
    isETH,
    tokenAddress,
    tokenAmount,
    swapAmountOutMin,
    dispatch,
  });
  return data;
};

const _zapDeposit = ({
  contract,
  gasPrice,
  //gasEstimate,
  address,
  vaultAddress,
  isETH,
  tokenAddress,
  tokenAmount,
  swapAmountOutMin,
  dispatch,
}) => {
  let transaction;
  let methodName;
  if (isETH && swapAmountOutMin) {
    console.log('zapInETH(vaultAddress, swapAmountOutMin)', vaultAddress, swapAmountOutMin,gasPrice);
    methodName = "zapInETH"
    transaction = contract.methods.zapInETH(vaultAddress, swapAmountOutMin).send({value:tokenAmount, from:address,gasPrice:gasPrice,gas:"1000000"});
    
  } else {
    console.log(
      'zapIn(vaultAddress, swapAmountOutMin, tokenAddress, tokenAmount)',
      vaultAddress,
      swapAmountOutMin,
      tokenAddress,
      tokenAmount
    );
    console.log('address ', address)
    methodName = "zapIn"
    transaction = contract.methods.zapIn(vaultAddress, swapAmountOutMin, tokenAddress, tokenAmount),send({from:address})
      
  }

  return new Promise((resolve, reject) => {
    
    transaction
      .on('transactionHash', function (hash) {
        console.log(hash);
       
        
      
      })
      .on('receipt', function (receipt) {
        console.log('allooo ',receipt.blockHash);
        resolve(receipt);
      })
      .on('error', function (error) {
        console.log(error);
        reject(error);
      })
      .catch(error => {
        //alert(`${error} , ${vaultAddress} , ${tokenAmount} , ${swapAmountOutMin}`)
        reject(error);
      });
  });
};
