
import { uniV3ZapABI, uniswapV2RouterABI } from '../config';

export const zapDepositEstimate = ({
  wallet,
  zapAddress,
  vaultAddress,
  tokenAddress,
  tokenAmount,
  web3,
}) => {
  const contract = new web3.eth.Contract(uniV3ZapABI,zapAddress);
  
  console.log("arrivaaaa ",vaultAddress, tokenAddress, tokenAmount)
  return contract.methods.estimateSwap(vaultAddress, tokenAddress, tokenAmount).call({from:wallet.address});
  // { swapAmountIn uint256, swapAmountOut uint256, swapTokenOut address }
};


export const zapWithdrawEstimate = ({ wallet, routerAddress, amountIn, reserveIn, reserveOut }) => {
  
    const contract = new ethers.Contract(routerAddress, uniswapV2RouterABI, wallet);
    contract.deployed();
    let ammOut = contract.getAmountOut(amountIn, reserveIn, reserveOut);
    return ammOut;
    // { amountOut uint }
};
  
