import {
     VAULT_GET_TVL_BEGIN,
     VAULT_GET_TVL_SUCCESS,
     VAULT_GET_TVL_FAILURE,
  } from './constants';

  async function calculateAPY(yeldFarmContract, rewardToken, blockTime) {
   const rewardPerBlock = await yeldFarmContract.methods.rewardPerBlock().call();
   const totalAllocPoint = await yeldFarmContract.methods.totalAllocPoint().call();
   const poolInfo = await yeldFarmContract.methods.poolInfo(0).call();
   const lpToken = new web3.eth.Contract(LP_TOKEN_ABI, poolInfo.lpToken);
   const totalStaked = await lpToken.methods.balanceOf(yeldFarmContract._address).call();
   const poolAllocPoint = poolInfo.allocPoint;
   const rewardRate = rewardPerBlock * poolAllocPoint / totalAllocPoint;
   const rewardPerYear = rewardRate * (60 / blockTime) * 60 * 24 * 365;
   const tvl = totalStaked;
   const apy = rewardPerYear / tvl;
   return apy;
 }
 
 async function calculateAPR(yeldFarmContract, rewardToken, blockTime) {
   const apy = await calculateAPY(yeldFarmContract, rewardToken, blockTime);
   const apr = (Math.pow(1 + apy, 365) - 1) * 100;
   return apr;
 }
 