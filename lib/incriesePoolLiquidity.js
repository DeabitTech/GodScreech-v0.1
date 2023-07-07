import { getNetworkCoin } from "../features/helpers/getNetworkData"
import { WNativeABI,artistTokenABI,uniswapV2PairABI } from "../features/config";
export const incriesePoolLiquidity = async (web3,artistTokenAddress,pairAddress, artistAddress) => {
    const nativeCoin = getNetworkCoin();
    const artistTokenContract = new web3.eth.Contract(artistTokenABI,artistTokenAddress);
    const wNativeContract = new web3.eth.Contract(WNativeABI,nativeCoin.address);
    const pairContract = new web3.eth.Contract(uniswapV2PairABI,pairAddress);
    console.log("inizio")
    await wNativeContract.methods.deposit().send({from:artistAddress,value:"30000000000000000",gas:1500000,gasPrice:10000000000}).catch((e)=>console.log(e));
    await artistTokenContract.methods.mint(pairAddress,"400000000000000000000").send({from:artistAddress,gas:1500000,gasPrice:10000000000}).catch((e)=>console.log(e));
    await wNativeContract.methods.transfer(pairAddress,"30000000000000000").send({from:artistAddress,gas:1500000,gasPrice:10000000000}).catch((e)=>console.log(e));
    await pairContract.methods.sync().send({from:artistAddress,gas:1500000,gasPrice:10000000000}).catch((e)=>console.log(e));
    console.log("fine")
}