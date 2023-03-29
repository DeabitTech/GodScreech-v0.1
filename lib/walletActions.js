
import erc20ABI from '../contractsABI/erc20ABI';
import { ethers } from 'ethers';
import { convertAmountToRawNumber } from '../features/helpers/decimalHelper';
export const sendEther = async (web3,wallet, to, amount) => {
  const nonce = await web3.eth.getTransactionCount(wallet.address, 'latest');
  amount = amount.replace(',','.');
  amount = web3.utils.toWei(amount,'ether')
  let txObject = {
      'chainId':97,
      'to': to, // faucet address to return eth
      'value': amount, // 1 ETH
      'gas': 30000,
      'nonce': nonce,
      
  }
  const signedTx = await web3.eth.accounts.signTransaction(txObject, wallet.privateKey).catch(e=>console.log(e));

  web3.eth.sendSignedTransaction(signedTx.rawTransaction)
  .on('transactionHash', hash => {
             
  })
  .on('receipt', receipt => {
    alert("e che ee")
  })
  .on('error', error => {
      
  })
  .catch(error => {
     
  })
  //  await web3.eth.sendTransaction({
  //     from:wallet.address,
  //     to,
  //     value: amount.toString(),
      
  //   }).cath((e)=>console.log(e));
  //   alert("fatto")
}


export const sendToken = async (web3,wallet,to,amount,type) => { 
    if (type === "ETH") throw new Error('Use sendEther function to send ETH')
  
    const tokenAddress = "0x67c2Cc781dcC422320a22F52327a5b2DcAF7625E"
    const contract = new web3.eth.Contract(erc20ABI,tokenAddress)
    
    await contract.
    methods.transfer(to, convertAmountToRawNumber(amount, 18))
    .send({from:wallet.address,gas:300000})
    .on('transactionHash', hash => {
             
    })
    .on('receipt', receipt => {
      alert("e che ee")
    })
    .on('error', error => {
        console.log(error)
    })
    .catch(error => {
      console.log(error)
    })
  }
  

export const getEtherBalance = async (wallet) => {
    const balance = await wallet.provider.getBalance(wallet.address)
    return Number(ethers.utils.formatEther(balance))
}

export const getTokenBalance = async (wallet) => {
   
    const contract = new ethers.Contract("0x70FE32815e5aae69cbfC20f7Fe249f2A70034052", erc20ABI, wallet)
    const balance = await contract.balanceOf(wallet.address);
    const decimals = await contract.decimals()
    const tokenBalance = ethers.utils.formatUnits(balance, decimals)
    return Number(tokenBalance)
}
  